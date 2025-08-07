'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useRouter } from 'next/navigation';
import { useMaterialStore } from '@/store';

/**
 * EditMaterialPage component renders a form for editing an existing material.
 * It fetches material data by ID and allows updating the material information.
 */
export default function EditMaterialPage() {
    // Extract material ID from URL parameters
    const { id } = useParams() as { id: string };
    const router = useRouter();
    const { materials, fetchMaterials, updateMaterial, loading, error } = useMaterialStore();
    const material = materials.find((material) => material.id === id);

    // Initialize form with react-hook-form
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    // Fetch material data if not already available and set form values
    useEffect(() => {
        if (!material) {
            fetchMaterials();
        } else {
            setValue('name', material.name);
            setValue('description', material.description);
            setValue('quantity', material.quantity);
            setValue('location', material.location);
        }
    }, [material, fetchMaterials, setValue]);

    // Validation function to ensure input is not purely numeric
    const validateNotNumber = (value: string) => {
        return isNaN(Number(value)) || "This field cannot contain only numbers";
    };

    // Handle form submission to update material
    const onSubmit = async (data: any) => {
        if (id) {
            await updateMaterial(id, { ...data, id, quantity: Number(data.quantity) });
            if (!error) router.push('/materials');
        }
        if (!error) router.push('/materials');
    };

    // Display message if material is not found
    if (!material) return <p className="p-6 text-center text-red-500">Material not found.</p>;

    return (
        <div className="p-6 max-w-lg mx-auto">
            <h1 className="text-3xl font-medium mb-6 text-center">Edit Material</h1>
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Material Name */}
                <input {...register('name', {
                    required: "Material name is required",
                    validate: validateNotNumber
                })}
                    placeholder="Material Name" className="input input-bordered w-full" />
                {errors.name && <p className="text-red-500">{String(errors.name.message)}</p>}

                {/* Description */}
                <textarea {...register('description', { maxLength: { value: 10000, message: "Description cannot exceed 10,000 characters" } })}
                    placeholder="Description" className="textarea textarea-bordered w-full" />
                {errors.description && <p className="text-red-500">{String(errors.description.message)}</p>}

                {/* Quantity */}
                <input type="number" {...register('quantity', {
                    required: "Quantity is required",
                    min: { value: 0, message: "Quantity cannot be negative" },
                    max: { value: 99999999, message: "Quantity cannot exceed 8 digits" }
                })} placeholder="Quantity" className="input input-bordered w-full" />
                {errors.quantity && <p className="text-red-500">{String(errors.quantity.message)}</p>}

                {/* Location */}
                <input {...register('location', {
                    required: "Location is required",
                    validate: validateNotNumber
                })}
                    placeholder="Location" className="input input-bordered w-full" />
                {errors.location && <p className="text-red-500">{String(errors.location.message)}</p>}

                {/* Submit button */}
                <button type="submit" disabled={loading} className="btn btn-outline btn-warning w-full">
                    {loading ? 'Updating...' : 'Update'}
                </button>
            </form>
        </div>
    );
}
