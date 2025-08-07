import { create } from 'zustand';
import config from './config';

export interface Material  {
  id: string; 
  name: string;
  description: string;
  quantity: number;
  location: string;
};

interface Store {
  materials: Material[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  fetchMaterials: (page?: number) => Promise<boolean>;
  addMaterial: (material: Omit<Material, "id">) => Promise<boolean>;
  updateMaterial: (id: string, updated: Partial<Material>) => Promise<boolean>;
  deleteMaterial: (id: string) => Promise<boolean>;
}


export const useMaterialStore = create<Store>((set) => ({
  materials: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,

  // Fetch materials from the API
  fetchMaterials: async (page = 1) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${config.API_URL}?page=${page}`);
      if (!res.ok) throw new Error(`Failed to fetch materials: ${res.statusText}`);

      const data = await res.json();

      if (!data || !Array.isArray(data.materials)) {
        throw new Error("Invalid response format: Expected an array inside 'materials' key");
      }

      set({
        materials: data.materials,
        loading: false,
        error: null,
        totalPages: data.totalPages,
        currentPage: data.currentPage,
      });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      console.error("Fetch Error:", errorMessage); 
      set({ loading: false, error: errorMessage });
      return false;
    }
  },

  // Add a new material to the store
  addMaterial: async (material) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(config.API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(material),
      });

      if (!res.ok) {
        const errorData = await res.json(); 
        console.log(errorData)
        throw new Error(errorData.error || "Failed to create material");
      }

      const newMaterial = await res.json();
      set((state) => ({ materials: [...state.materials, newMaterial], loading: false }));
      return true;
    } catch (err) {
      set({ loading: false, error: err instanceof Error ? err.message : "An unknown error occurred" });
      return false;
    }
  },

  // Update an existing material in the store
  updateMaterial: async (id, updated) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${config.API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error("Failed to update material");
      const updatedMaterial = await res.json();
      set((state) => ({
        materials: state.materials.map((material) => (material.id === id ? updatedMaterial : material)),
        loading: false,
      }));
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      set({ loading: false, error: errorMessage });
      return false;
    }
  },

  // Delete a material from the store
  deleteMaterial: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${config.API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete material");
      set((state) => ({
        materials: state.materials.filter((material) => material.id !== id),
        loading: false,
      }));
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      set({ loading: false, error: errorMessage });
      return false;
    }
  },
}));