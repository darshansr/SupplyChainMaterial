'use client';

import { useEffect } from 'react';
import { useMaterialStore } from '@/store';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

/**
 * This page displays the details of a material based on the provided ID.
 *
 * @todo Add loading state
 * @todo Add error state
 */
export default function MaterialDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const { materials, fetchMaterials } = useMaterialStore();
    const material = materials.find((material) => material.id === id);

    useEffect(() => {
        /**
         * Fetches the materials if the material with the provided ID is not found.
         * This is useful if the user navigates directly to the material detail page.
         */
        if (!material) {
            fetchMaterials();
        }
    }, [material, fetchMaterials]);

    if (!material) {
        return (
            <p className="p-6 text-center text-red-500">
                Material not found. Try going back and selecting a material from the list.
            </p>
        );
    }

    return (
        <div className="p-6 max-w-lg mx-auto">
            <div className="card bg-base-100 shadow-xl border border-gray-200">
                <div className="card-body">
                    <h1 className="text-3xl font-bold text-primary">{material.name}</h1>
                    <p className="text-gray-600 mt-2">{material.description}</p>

                    {/* Quantity & Location with Badges */}
                    <div className="mt-4 space-y-2">
                        <p>
                            <span className="font-semibold">Quantity:</span>
                            <span className="badge badge-primary ml-2">{material.quantity}</span>
                        </p>
                        <p>
                            <span className="font-semibold">Location:</span>
                            <span className="badge badge-secondary ml-2">{material.location}</span>
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="card-actions justify-end mt-6">
                        <Link href={`/materials/${material.id}/edit`} className="btn btn-warning btn-outline">
                            Edit
                        </Link>
                        <button onClick={() => router.back()} className="btn btn-secondary btn-outline">
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
