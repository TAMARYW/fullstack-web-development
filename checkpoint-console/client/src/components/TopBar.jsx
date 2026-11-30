import { useAppContext } from '../context/AppContext.jsx';

export default function TopBar() {
  const { operator, theme, toggleTheme } = useAppContext();

  return (
    <header className="card top-bar">
      <span>Operator: {operator.name}</span>
      <button onClick={toggleTheme}>
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
    </header>
  );
}