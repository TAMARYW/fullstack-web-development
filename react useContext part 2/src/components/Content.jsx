import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export default function Content() {
    const { theme } = useContext(ThemeContext);
    const isDark = theme === 'dark';

    const cards = [
        { id: 1, title: 'כרטיסייה 1', description: 'זהו תוכן הדוגמה של הכרטיסייה הראשונה.' },
        { id: 2, title: 'כרטיסייה 2', description: 'זהו תוכן הדוגמה של הכרטיסייה השנייה.' },
        { id: 3, title: 'כרטיסייה 3', description: 'זהו תוכן הדוגמה של הכרטיסייה השלישית.' }
    ];

    return (
        <main style={{ 
            padding: '30px 20px',
            backgroundColor: isDark ? '#121212' : '#ffffff',
            color: isDark ? '#ffffff' : '#333333',
            minHeight: '60vh',
            transition: 'all 0.3s ease'
        }}>
            <h2>תוכן מרכזי</h2>
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '20px', 
                marginTop: '20px' 
            }}>
                {cards.map((card) => (
                    <div 
                        key={card.id} 
                        style={{ 
                            padding: '20px', 
                            borderRadius: '10px', 
                            backgroundColor: isDark ? '#2a2a2a' : '#f9f9f9',
                            color: isDark ? '#e0e0e0' : '#333333',
                            border: isDark ? '1px solid #444' : '1px solid #eee',
                            boxShadow: isDark ? '0 4px 10px rgba(0,0,0,0.5)' : '0 4px 10px rgba(0,0,0,0.05)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}