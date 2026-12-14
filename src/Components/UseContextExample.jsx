import { ThemeProvider, useTheme } from "../context/ThemeContext";

function ThemePanel() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`theme-panel ${theme}`}>
      <h3>Current theme: {theme}</h3>
      <p>This component receives theme data using useContext.</p>
      <button onClick={toggleTheme}>Change theme</button>
    </div>
  );
}

function UseContextExample() {
  return (
    <section className="example">
      <h2>4. useContext - Share data</h2>
      <p>Example: Share a light/dark theme with a child component.</p>
      <ThemeProvider>
        <ThemePanel />
      </ThemeProvider>
    </section>
  );
}

export default UseContextExample;
