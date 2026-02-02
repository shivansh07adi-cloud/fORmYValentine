
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import ValentineCard from './components/ValentineCard';
import SuccessView from './components/SuccessView';

type AppState = 'login' | 'proposal' | 'success';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('login');
  const [stars, setStars] = useState<{ id: number; char: string }[]>([]);

  // Create floating background stars/sparkles
  useEffect(() => {
    const starCount = 20;
    const chars = ['✨', '🌟', '⭐', '💫'];
    const newStars = Array.from({ length: starCount }, (_, i) => ({
      id: i,
      char: chars[Math.floor(Math.random() * chars.length)]
    }));
    setStars(newStars);
  }, []);

  const handleLoginSuccess = () => {
    setState('proposal');
  };

  const handleYesClick = () => {
    setState('success');
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#fff0f3] selection:bg-rose-200">
      {/* Background Floating Stars */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {stars.map((s) => (
          <div
            key={s.id}
            className="sparkle text-2xl md:text-4xl"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${7 + Math.random() * 8}s`,
            }}
          >
            {s.char}
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        {state !== 'login' && <Header />}
        
        <main className="w-full max-w-2xl flex flex-col items-center justify-center">
          {state === 'login' && (
            <LoginForm onLoginSuccess={handleLoginSuccess} />
          )}
          
          {state === 'proposal' && (
            <ValentineCard onYes={handleYesClick} />
          )}
          
          {state === 'success' && (
            <SuccessView />
          )}
        </main>
      </div>

      <footer className="fixed bottom-4 text-center w-full text-rose-300 text-sm font-bold tracking-[0.3em] opacity-80 uppercase cursor-pointer footer-glow">
        Made by Shivansh
      </footer>
    </div>
  );
};

export default App;
