import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#1A0A2E] items-center justify-center">
      <div className="w-full max-w-md p-8 bg-[#0F0F15] border border-[#1E0F35] rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-xl overflow-hidden flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(212,160,23,0.4)]">
            <img src="/logo-xdigital.jpg" alt="X Digital" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">X Digital</h1>
          <p className="text-[#D4A017] text-sm uppercase tracking-wider">Hermes Agent — Entrar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#C0C0C0] block">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-[#D4A017]/60" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full pl-10 pr-4 py-3 bg-[#1A0A2E] border border-[#1E0F35]/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#D4A017]/50 focus:border-transparent transition-all placeholder-[#94A3B8]/40"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#C0C0C0] block">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-[#D4A017]/60" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#1A0A2E] border border-[#1E0F35]/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#D4A017]/50 focus:border-transparent transition-all placeholder-[#94A3B8]/40"
              />
            </div>
          </div>

          {error && (
            <div className="bg-[#3D1C7A]/10 border border-[#3D1C7A]/30 text-[#3D1C7A] text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D4A017] hover:bg-[#4e8a8c] disabled:opacity-50 text-[#1A0A2E] font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Entrando...
              </span>
            ) : (
              <span>Entrar</span>
            )}
          </button>

          <div className="text-center mt-6">
            <a
              href="/recuperar-senha"
              className="text-[#D4A017] text-sm hover:underline hover:text-[#D4A017]/80 transition-colors"
            >
              Esqueceu a senha? Enviar link de redefinição por e-mail
            </a>
          </div>

          <div className="mt-6 pt-6 border-t border-[#1E0F35]/40 text-xs text-[#94A3B8] text-center">
            Credenciais de demonstração:<br />
            corporacaoxdigital@gmail.com / Hermes@2879#
          </div>
        </form>
      </div>
    </div>
  );
}
