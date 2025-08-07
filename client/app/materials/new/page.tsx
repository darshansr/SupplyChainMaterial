"use client";

import { useMaterialStore } from "@/store";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function NewMaterialPage() {
    /**
     * useForm hook provides `register`, `handleSubmit`, `formState` and other useful functions
     * to handle form state and validation.
     */
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
        clearErrors,
    } = useForm();
    /**
     * useMaterialStore hook provides Zustand store functions to handle addMaterial, loading and error states.
     */
    const { addMaterial, loading, error } = useMaterialStore();
    /**
     * useRouter hook provides the `router` object for client-side navigation.
     */
    const router = useRouter();

    useEffect(() => {
        console.log("Zustand Error State:", error);
        if (error) {
            // Show API error in form
            setError("apiError", { type: "manual", message: error });
        } else {
            clearErrors("apiError");
        }
    }, [error, setError, clearErrors]);

    /**
     * Custom validation function to check if a field contains only numbers
     * @param value string value to check
     * @returns Validation error message if the value contains only numbers
     */
    const validateNotNumber = (value: string) => {
        return isNaN(Number(value)) || "This field cannot contain only numbers";
    };

    /**
     * Handles form submission and validation
     * @param data form data object
     */
    const onSubmit = async (data: any) => {
        console.log("Submitting Form Data:", data);

        // Reset Zustand error before submitting
        useMaterialStore.setState({ error: null });
        clearErrors("apiError");

        const success = await addMaterial({ ...data, quantity: Number(data.quantity) });

        console.log("Submission Result:", success);

        if (success) {
            router.push("/materials");
        } else {
            console.log("Submission Failed: Zustand error state remains.");
        }
    };

    return (
        <div className="p-6 max-w-lg mx-auto">
            <h1 className="text-2xl font-medium mb-6 text-center">Add New Material</h1>

            {/*Persistent API Error Message */}
            {errors.apiError?.message && <div className="alert alert-error">{errors.apiError.message.toString()}</div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Material Name */}
                <input
                    {...register("name", {
                        required: "Material name is required",
                        minLength: { value: 3, message: "Name must be at least 3 characters" },
                        maxLength: { value: 50, message: "Name cannot exceed 50 characters" },
                        validate: validateNotNumber,
                        // Clear error when user types
                        onChange: () => useMaterialStore.setState({ error: null }),
                    })}
                    placeholder="Material Name"
                    className="input input-bordered w-full"
                />
                {errors.name && <p className="text-red-500">{String(errors.name.message)}</p>}

                {/* Description */}
                <textarea
                    {...register("description", { maxLength: { value: 10000, message: "Description cannot exceed 10,000 characters" } })}
                    placeholder="Description"
                    className="textarea textarea-bordered w-full"
                />
                {errors.description && <p className="text-red-500">{errors.description.message?.toString()}</p>}

                {/* Quantity */}
                <input
                    type="number"
                    {...register("quantity", {
                        required: "Quantity is required",
                        min: { value: 0, message: "Quantity cannot be negative" },
                        max: { value: 99999999, message: "Quantity cannot exceed 8 digits" },
                    })}
                    placeholder="Quantity"
                    className="input input-bordered w-full"
                />
                {errors.quantity && <p className="text-red-500">{errors.quantity.message?.toString()}</p>}

                {/* Location */}
                <input
                    {...register("location", {
                        required: "Location is required",
                        validate: validateNotNumber,
                    })}
                    placeholder="Location"
                    className="input input-bordered w-full"
                />
                {errors.location && <p className="text-red-500">{errors.location.message?.toString()}</p>}

                <button
                    type="submit"
                    disabled={loading || isSubmitting}
                    className="btn btn-outline btn-primary w-full"
                    onClick={() => console.log("Submit Button Clicked!")}
                >
                    {loading ? "Submitting..." : "Submit"}
                </button>
            </form>
        </div>
    );
}
