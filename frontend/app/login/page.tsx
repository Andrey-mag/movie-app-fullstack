'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const theme = {
  bg: 'bg-black',
  card: 'bg-zinc-900',
  border: 'border-zinc-800',
  input: 'bg-zinc-800 border-zinc-700 text-white',
  primary: 'text-yellow-400',
  primaryBg: 'bg-yellow-400',
  primaryHover: 'hover:bg-yellow-300',
  focus: 'focus:border-yellow-400',
};

const Login = () => {
  const router = useRouter();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  const handleClick = () => {
    if (!login.trim() || !password.trim()) {
      alert('Заполни все поля');
      return;
    }

    router.push('/movies');
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${theme.bg}`}
    >
      <div
        className={`${theme.card} p-8 rounded-2xl shadow-xl w-80 ${theme.border}`}
      >
        <h1 className={`text-3xl font-bold text-center mb-6 ${theme.primary}`}>
          Filmly
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            placeholder="Login"
            className={`p-3 rounded-lg outline-none border transition ${theme.input} ${theme.focus}`}
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className={`p-3 rounded-lg outline-none border transition ${theme.input} ${theme.focus}`}
          />

          <button
            onClick={handleClick}
            className={`p-3 rounded-lg font-semibold text-black transition ${theme.primaryBg} ${theme.primaryHover}`}
          >
            Вход
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
