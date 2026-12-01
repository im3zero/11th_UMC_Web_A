import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthStore {
  accessToken: string | null;
  setAccessToken: (accessToken: string | null) => void;
}

const serverStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (accessToken) => set({ accessToken }),
    }),
    {
      name: "umcine-auth-store",
      // 서버에는 localStorage가 없어서, 서버에서는 아무것도 저장하지 않는 저장소를 써요.
      storage: createJSONStorage(() => (typeof window === "undefined" ? serverStorage : localStorage)),
      partialize: (state) => ({ accessToken: state.accessToken }),
      // 서버에서는 localStorage가 없어서 브라우저에서 직접 불러와요. (providers.tsx)
      skipHydration: true,
    },
  ),
);
