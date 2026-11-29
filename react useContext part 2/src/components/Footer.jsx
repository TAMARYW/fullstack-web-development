import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export default function Footer() {
    const { theme } = useContext(ThemeContext);
    const isDark = theme === 'dark';

    return (
        <footer style={{ 
            padding: '15px 20px', 
            textAlign: 'center', 
            backgroundColor: isDark ? '#1e1e1e' : '#f4f4f4',
            color: isDark ? '#aaaaaa' : '#666666',
            borderTop: isDark ? '1px solid #444' : '1px solid #ccc',
            transition: 'all 0.3s ease'
        }}>
            <p style={{ margin: 0, fontWeight: 'bold' }}>
                Theme: {theme.toUpperCase()}
            </p>
        </footer>
    );
}