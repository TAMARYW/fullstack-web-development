import { useState, useEffect } from 'react';
import { AppContext } from './context/AppContext.jsx';
import LoginPanel from './components/LoginPanel.jsx';
import TopBar from './components/TopBar.jsx';
import StatusCard from './components/StatusCard.jsx';
import CommsPanel from './components/CommsPanel.jsx';

export default function App() {
  const [token, setToken] = useState(null);
  const [operator, setOperator] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <AppContext.Provider value={{ token, operator, theme, toggleTheme }}>
      {token ? (
        <>
          <TopBar />
          <main>
            <StatusCard />
            <CommsPanel />
          </main>
        </>
      ) : (
        <LoginPanel setToken={setToken} setOperator={setOperator} />)}
    </AppContext.Provider>
  );
}