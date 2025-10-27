import { useRef, useState } from "react";
import startIcon from "../assets/start.png";
import pauseIcon from "../assets/pause.png";
import stopIcon from "../assets/stop.png";
import redStopIcon from "../assets/red-stop.png";
import resetIcon from "../assets/reset.png";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isStopped, setIsStopped] = useState(false);
  const intervalRef = useRef(null);

  const startPauseTimer = () => {
    if (isStopped) return; // Prevent starting if timer is stopped

    if (isRunning) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
    } else {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsStopped(true);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setTime(0);
    setIsRunning(false);
    setIsStopped(false);
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}:${String(milliseconds).padStart(2, "0")}`;
  };

  return (
    <div className="stopwatch">
      
      <h1>{formatTime(time)}</h1>
      <div className="buttons">
        {/* Start / Pause */}
        <button onClick={startPauseTimer} disabled={isStopped}>
          <img
            src={isRunning ? pauseIcon : startIcon}
            alt={isRunning ? "Pause" : "Start"}
            className="icon rotate-on-hover"
          />
        </button>

        {/* Stop */}
        <button onClick={stopTimer}>
          <img
            src={isStopped ? redStopIcon : stopIcon}
            alt="Stop"
            className="icon rotate-on-hover"
          />
        </button>

        {/* Reset */}
        <button onClick={resetTimer}>
          <img src={resetIcon} alt="Reset" className="icon rotate-on-hover" />
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;
