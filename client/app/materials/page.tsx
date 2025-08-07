"use client";

import { useEffect, useState } from "react";
import { useMaterialStore } from "@/store";
import Link from "next/link";

/**
 * MaterialsPage component renders a table with all materials.
 * It also provides features to sort, search, and delete materials.
 */
export default function MaterialsPage() {
  // Destructure Zustand store values and functions
  const {
    materials,
    fetchMaterials,
    deleteMaterial,
    loading,
    error,
    currentPage,
    totalPages,
  } = useMaterialStore();

  // State for search input
  const [search, setSearch] = useState("");
  const [materialToDelete, setMaterialToDelete] = useState<string | null>(null);
  const [sortField, setSortField] = useState<keyof typeof materials[0] | null>(
    null
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    fetchMaterials(currentPage); // Fetch materials for the selected page
  }, [currentPage]);

  // Fetch materials when page changes
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      fetchMaterials(page);
    }
  };

  // Filter materials based on search input name, location, or quantity
  const filteredMaterials = materials.filter(
    (material) =>
      material.name.toLowerCase().includes(search.toLowerCase()) ||
      material.location.toLowerCase().includes(search.toLowerCase()) ||
      material.quantity.toString().includes(search)
  );

  // Sort materials dynamically
  const sortedMaterials = [...filteredMaterials].sort((a, b) => {
    if (!sortField) return 0; // No sorting applied

    if (a[sortField]! < b[sortField]!) return sortOrder === "asc" ? -1 : 1;
    if (a[sortField]! > b[sortField]!) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Toggle sort order when clicking column header
  const handleSort = (field: keyof typeof materials[0]) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <>
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-medium mb-6 text-center">Materials List</h1>
        <div className="flex justify-end mb-4">
          <Link href="/materials/new" className="btn btn-outline btn-primary">
            Add New Material
          </Link>
          {materialToDelete && (
            <div className="modal modal-open">
              <div className="modal-box">
                <h3 className="font-bold text-lg">Confirm Deletion</h3>
                <p className="py-4">
                  Are you sure you want to delete this material?
                </p>
                <div className="modal-action">
                  <button
                    onClick={() => {
                      deleteMaterial(materialToDelete);
                      setMaterialToDelete(null);
                    }}
                    className="btn btn-outline btn-error"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setMaterialToDelete(null)}
                    className="btn btn-outline"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* Search Bar */}
        <div className="mb-4 flex items-center gap-2">
          <input
            type="text"
            placeholder="Search by name, quantity, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input input-bordered w-full"
          />
          <button
            onClick={() => setSearch("")}
            className="btn btn-outline btn-secondary"
          >
            Clear
          </button>
        </div>
        {/* Show loading indicator */}
        {loading && <progress className="progress w-full"></progress>}

        {/* Show error message */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* Show message when list is empty */}
        {!loading && sortedMaterials.length === 0 && !error && (
          <div className="text-center text-gray-500 p-6">
            <p className="text-lg">No materials found.</p>
            <p>Click the "Add New Material" button to create one.</p>
          </div>
        )}

        {/* Show materials table if there are materials */}
        {sortedMaterials.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr>
                    <th
                      className="cursor-pointer"
                      onClick={() => handleSort("name")}
                    >
                      Name{" "}
                      {sortField === "name" &&
                        (sortOrder === "asc" ? "⬆" : "⬇")}
                    </th>
                    <th
                      className="cursor-pointer"
                      onClick={() => handleSort("quantity")}
                    >
                      Quantity{" "}
                      {sortField === "quantity" &&
                        (sortOrder === "asc" ? "⬆" : "⬇")}
                    </th>
                    <th
                      className="cursor-pointer"
                      onClick={() => handleSort("location")}
                    >
                      Location{" "}
                      {sortField === "location" &&
                        (sortOrder === "asc" ? "⬆" : "⬇")}
                    </th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedMaterials.map((material) => (
                    <tr key={material.id} className="hover">
                      <td>{material.name}</td>
                      <td>{material.quantity}</td>
                      <td>{material.location}</td>
                      <td>
                        <Link
                          href={`/materials/${material.id}`}
                          className="btn btn-outline btn-info btn-sm"
                        >
                          View
                        </Link>
                        <Link
                          href={`/materials/${material.id}/edit`}
                          className="btn btn-outline btn-warning btn-sm mx-2"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => {
                            setMaterialToDelete(material.id);
                          }}
                          className="btn btn-outline btn-error btn-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-center items-center gap-2 mt-6">
              <button
                className="btn btn-outline"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                Previous
              </button>

              {/* Page Numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`btn ${
                      currentPage === page ? "btn-primary" : "btn-outline"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                className="btn btn-outline"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
