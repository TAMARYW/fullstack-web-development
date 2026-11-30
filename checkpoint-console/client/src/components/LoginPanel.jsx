import { useState } from 'react';
import { login } from '../api/client.js';
import { useAppContext } from '../context/AppContext.jsx';

export default function LoginPanel({ setToken, setOperator }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { theme, toggleTheme } = useAppContext();

    async function handleLogin(e) {
        e.preventDefault();
        setError('');
        try {
            const data = await login({ username, password });
            setOperator(data.operator);
            setToken(data.token);
        } catch (err) {
            setError('Login failed');
        }
    }

    return (
        <form className="card" onSubmit={handleLogin}>
            <h2>Please log in to continue</h2>
            <input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
            <button type="button" onClick={toggleTheme}>
                {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </button>
            {error && <p className="error">{error}</p>}
        </form>
    );
}