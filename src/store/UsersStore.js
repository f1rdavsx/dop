import { create } from "zustand";
import api1 from "../api1/axios";

const UsersStore = create((set) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });

    try {
      const response = await api1.get("");
      set({ users: response.data, loading: false });
    } catch {
      set({ error: "Не найден", loading: false });
    }
  },
}));

export default UsersStore;
