import { useTheme } from "../context/ThemeContext";
import sunIcon from "../assets/sun.png";
import moonIcon from "../assets/moon.png";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <img
        src={theme === "light" ? moonIcon : sunIcon}
        alt="Toggle Theme"
        className="icon theme-rotate-on-hover"
      />
    </button>
  );
};

export default ThemeToggle;
