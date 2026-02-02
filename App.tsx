
import React, { useState, useEffect } from 'react';
import { STUDENTS } from './constants';
import { UserSession } from './types';
import Login from './Login';
import MarinaDashboard from './Marina';
import CacheDashboard from './Cache';
import BastiDashboard from './Basti';
import CarneDashboard from './Carne';

const App: React.FC = () => {
  const [session, setSession] = useState<UserSession | null>(null);

  // Simple local storage persistence
  useEffect(() => {
    const saved = localStorage.getItem('vibe_session');
    if (saved) {
      setSession(JSON.parse(saved));
    }
  }, []);

  const handleLogin = (user: string, pass: string) => {
    const studentKey = user.toLowerCase().trim();
    const student = STUDENTS[studentKey];
    
    if (student && student.pass === pass) {
      const newSession = { studentId: student.id, name: student.name };
      setSession(newSession);
      localStorage.setItem('vibe_session', JSON.stringify(newSession));
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem('vibe_session');
  };

  if (!session) {
    return <Login onLogin={handleLogin} />;
  }

  // Route manually to keep it flat and simple
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <header className="p-4 bg-slate-800/50 border-b border-slate-700 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">V</div>
          <h1 className="text-lg font-semibold tracking-tight">Vibecoding Portal</h1>
        </div>
        <button 
          onClick={handleLogout}
          className="text-xs font-medium uppercase tracking-widest text-slate-400 hover:text-white transition-colors border border-slate-700 px-3 py-1.5 rounded-md"
        >
          Cerrar Sesión
        </button>
      </header>

      <main className="flex-1">
        {session.studentId === 'marina' && <MarinaDashboard />}
        {session.studentId === 'cache' && <CacheDashboard />}
        {session.studentId === 'basti' && <BastiDashboard />}
        {session.studentId === 'carne' && <CarneDashboard />}
      </main>

      <footer className="p-6 text-center text-slate-500 text-xs border-t border-slate-800 bg-slate-900/80">
        © {new Date().getFullYear()} Vibecoding Course - Panel de Estudiante
      </footer>
    </div>
  );
};

export default App;
