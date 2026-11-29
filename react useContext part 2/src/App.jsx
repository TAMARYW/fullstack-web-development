import { useState } from 'react';
import { ThemeContext } from './components/ThemeContext';
import Header from './components/Header';
import Content from './components/Content';
import Footer from './components/Footer';

export default function App() {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div style={{ fontFamily: 'sans-serif', direction: 'rtl', minHeight: '100vh' }}>
                <Header />
                <Content />
                <Footer />
            </div>
        </ThemeContext.Provider>
    );
}