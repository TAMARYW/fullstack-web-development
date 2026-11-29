import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export default function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDark = theme === 'dark';

    return (
        <header style={{ 
            padding: '15px 20px', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            backgroundColor: isDark ? '#1e1e1e' : '#f4f4f4',
            color: isDark ? '#ffffff' : '#333333',
            borderBottom: isDark ? '1px solid #444' : '1px solid #ccc',
            transition: 'all 0.3s ease'
        }}>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>האפליקציה שלי</h1>
            <button 
                onClick={toggleTheme}
                style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: isDark ? '#ffca28' : '#333333',
                    color: isDark ? '#000000' : '#ffffff',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease'
                }}
            >
                {isDark ? 'מצב אור ☀️' : 'מצב לילה 🌙'}
            </button>
        </header>
    );
}