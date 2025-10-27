import Stopwatch from "./components/Stopwatch";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <h2 className="title">Stop Watch</h2>
        <div className="header">
          
          <ThemeToggle />
        </div>
        <div className="content">
          <Stopwatch />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
