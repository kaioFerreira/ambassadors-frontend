import api from "@/service/api";
import { getToken, setToken, removeToken } from "@/lib/utils";
import React, { ReactNode, useCallback, useState } from "react";
import { AuthContext } from "./authContext";

interface AuthState {
  token: string;
}

interface AppProviderProps {
  children: ReactNode;
}

interface IProps {
  identifier: string;
  password?: string;
  usePassword: boolean;
  keepConnected: boolean;
}

const AuthProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [, setData] = useState<AuthState>(() => {
    const token = getToken();

    if (token) {
      api.defaults.headers.authorization = `Bearer ${token}`;
      return { token };
    }

    delete api.defaults.headers.authorization;
    return {} as AuthState;
  });

  const signIn = useCallback(
    async ({ identifier, password, usePassword, keepConnected }: IProps) => {
      localStorage.removeItem("@Locavibe:selectedPartners");
      localStorage.removeItem("@Locavibe:selectedCompanies");
      localStorage.removeItem("@Locavibe:token");

      const response = await api.post("session", {
        identifier,
        password,
        keepConnected,
        usePassword,
      });

      const { token } = response.data;

      setToken(token);
      api.defaults.headers.authorization = `Bearer ${token}`;

      setData({ token });

      await new Promise((resolve) => setTimeout(resolve, 100));
    },
    []
  );

  const signInWithToken = useCallback(async (token: string) => {
    localStorage.removeItem("@Locavibe:selectedPartners");
    localStorage.removeItem("@Locavibe:selectedCompanies");
    localStorage.removeItem("@Locavibe:token");

    setToken(token);
    api.defaults.headers.authorization = `Bearer ${token}`;

    setData({ token });

    await new Promise((resolve) => setTimeout(resolve, 100));
  }, []);

  const signOut = useCallback(async () => {
    try {
      removeToken();

      window.location.href = "/";
    } catch (error) {
      console.error("Erro durante logout:", error);
      window.location.href = "/";
    }
  }, []);

  return (
    <AuthContext.Provider value={{ signIn, signInWithToken, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider };
