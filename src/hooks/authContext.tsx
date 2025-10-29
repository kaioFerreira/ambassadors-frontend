import { createContext } from "react";

export interface SignInCredentials {
  identifier: string;
  password?: string;
  usePassword: boolean;
  keepConnected: boolean;
}

export interface AuthContextData {
  signIn(credentials: SignInCredentials): Promise<void>;
  signInWithToken(token: string): Promise<void>;
  signOut(): Promise<void>;
}

export const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData
);
