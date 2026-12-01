import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

type AuthContextType = {
  token: string | null;
  loading: boolean;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setToken(await SecureStore.getItemAsync("access_token"));
      } catch (e) {
        console.log("erro ao ler token", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function signIn(access_token: string) {
    await SecureStore.setItemAsync("access_token", access_token);
    setToken(access_token);
  }

  async function signOut() {
    await SecureStore.deleteItemAsync("access_token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro do AuthProvider");
  return ctx;
}