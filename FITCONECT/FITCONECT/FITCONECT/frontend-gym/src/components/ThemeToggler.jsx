import React, { useContext } from 'react';
import ThemeContext from '../context/ThemeContext';

const ThemeToggler = () => {
  // O value no Provider é [theme, setTheme], por isso desestruturamos assim:
  const [theme, setTheme] = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <button onClick={toggleTheme} className="theme-btn">
      Alternar para modo {theme === 'light' ? 'Escuro' : 'Claro'}
    </button>
  );
};

export default ThemeToggler;