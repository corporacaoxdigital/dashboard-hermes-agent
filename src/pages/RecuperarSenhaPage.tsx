import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, Lock } from 'lucide-react';

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simula envio de e-mail
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="flex h-screen bg-[#0A0A0F] items-center justify-center">
      <div className="w-full max-w-md p-8 bg-[#0F0F15] border border-[#1A1A2E] rounded-2xl shadow-2xl">
        {!sent ? (
          <>
            <div className="flex items-center gap-2 mb-8">
              <button
                onClick={() => navigate('/login')}
                className="p-2 text-[#94A3B8] hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <Lock className="w-6 h-6 text-[#5F9EA0]" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Redefinir Senha</h1>
            <p className="text-[#94A3B8] text-sm mb-6">
              Informe seu e-mail e enviaremos um link para criar uma nova senha.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#D3D3D3] block">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-[#5F9EA0]/60" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full pl-10 pr-4 py-3 bg-[#0A0A0F] border border-[#1A1A2E]/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#5F9EA0]/50 focus:border-transparent transition-all placeholder-[#94A3B8]/40"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#5F9EA0] hover:bg-[#4e8a8c] disabled:opacity-50 text-[#0A0A0F] font-bold py-3 px-4 rounded-xl transition-colors"
              >
                {loading ? 'Enviando...' : 'Enviar link de redefinição'}
              </button>
            </form>

            <div className="mt-6 text-xs text-[#94A3B8] text-center">
              Se o e-mail estiver cadastrado, você receberá o link em instantes.
            </div>
          </>
        ) : (
          <>
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-[#5F9EA0]/20 rounded-full flex items-center justify-center mx-auto mb-4 text-[#5F9EA0]">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">E-mail enviado!</h2>
              <p className="text-[#94A3B8] text-sm">
                Verifique sua caixa de entrada e clique no link para redefinir sua senha.
              </p>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="w-full bg-[#0A0A0F] border border-[#1A1A2E]/50 hover:border-[#5F9EA0]/50 text-[#5F9EA0] font-medium py-3 px-4 rounded-xl transition-colors"
            >
              Voltar para o login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
