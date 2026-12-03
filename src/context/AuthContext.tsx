import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type User = {
  name: string;
  role: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'xdigital_dashboard_auth';

const VALID_EMAIL = 'corporacaoxdigital@gmail.com';
const VALID_PASSWORD = 'Hermes@2879#';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        // ignore corrupt storage
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    // Simula uma pequena latência de rede para a experiência de login
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      const authUser: User = { name: 'Kleber Siqueira', role: 'Presidente — X Digital', email };
      setUser(authUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
    } else {
      throw new Error('E-mail ou senha inválidos');
    }
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return ctx;
}
