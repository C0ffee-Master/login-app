import { useState } from 'react';
import { Input } from './components/Input';

function App() {
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const newErrors = {};

    // Validación básica para disparar estados visuales
    if (!email || !email.includes('@')) {
      newErrors.email = "Introduce un correo electrónico válido.";
    }
    if (!password || password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres.";
    }

    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      console.log("Login exitoso", { email, password });
      // Simular carga
      setTimeout(() => setIsLoading(false), 1500);
    } else {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f3f4f6] p-4 font-sans">
      <div className="w-full max-w-105 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 p-10">
        
        {/* Encabezado */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#0284c7]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-[#0284c7] rounded-lg rotate-12"></div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Bienvenido</h1>
          <p className="text-gray-500 text-sm mt-1">Ingresa a tu panel de control</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Correo electrónico" 
            name="email"
            type="email"
            placeholder="correo@ejemplo.com"
            error={errors.email}
          />
          
          <div className="relative group">
            <Input 
              label="Contraseña" 
              name="password"
              type="password"
              placeholder="••••••••"
              error={errors.password}
            />
            <button 
              type="button" 
              className="absolute right-0 top-0 text-[12px] font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors"
            >
              ¿Olvidaste la clave?
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`
              w-full py-3.5 px-4 rounded-xl font-bold text-white transition-all duration-200
              shadow-lg shadow-[#0284c7]/20
              bg-[#0284c7]
              hover:bg-[#0369a1] active:scale-[0.98]
              focus:outline-none focus:ring-4 focus:ring-[#0284c7]/30
              disabled:opacity-70 disabled:cursor-not-allowed
            `}
          >
            {isLoading ? "Cargando..." : "Entrar ahora"}
          </button>
        </form>

        <p className="text-center mt-8 text-[14px] text-gray-500">
          ¿No tienes cuenta? <span className="text-[#0284c7] font-bold cursor-pointer hover:underline underline-offset-4">Crea una aquí</span>
        </p>
      </div>
    </div>
  );
}

export default App;