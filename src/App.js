import React, { useState, useEffect, useCallback } from "react";
import "./App.css";

function App() {
  const [mode, setMode] = useState("pomodoro"); // 'pomodoro', 'shortBreak', 'longBreak'
  const [time, setTime] = useState(25 * 60); // Waktu dalam detik
  const [isActive, setIsActive] = useState(false);
  const [pomodoroCount, setPomodoroCount] = useState(0);

  // UBAH FUNGSI INI DENGAN useCallback
  const handleTimerEnd = useCallback(() => {
    setIsActive(false);
    if (mode === "pomodoro") {
      const newCount = pomodoroCount + 1;
      setPomodoroCount(newCount);
      if (newCount % 4 === 0) {
        // Kita pindah switchMode ke dalam fungsi ini agar lebih rapi
        setIsActive(false);
        setMode("longBreak");
        setTime(15 * 60);
      } else {
        setIsActive(false);
        setMode("shortBreak");
        setTime(5 * 60);
      }
    } else {
      setIsActive(false);
      setMode("pomodoro");
      setTime(25 * 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, pomodoroCount]); // Dependensi untuk useCallback

  // useEffect untuk menangani timer
  useEffect(() => {
    let interval = null;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((time) => time - 1);
      }, 1000);
    } else if (isActive && time === 0) {
      handleTimerEnd();
    } else {
      clearInterval(interval);
    }

    document.title = `${formatTime(time)} - ${
      mode === "pomodoro" ? "Focus!" : "Break"
    }`;

    return () => clearInterval(interval);
    // UBAH DEPENDENCY ARRAY DI SINI
  }, [isActive, time, handleTimerEnd, mode]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const switchMode = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    if (newMode === "pomodoro") {
      setTime(25 * 60);
    } else if (newMode === "shortBreak") {
      setTime(5 * 60);
    } else {
      setTime(15 * 60);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    switchMode(mode);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes < 10 ? "0" : ""}${minutes}:${
      remainingSeconds < 10 ? "0" : ""
    }${remainingSeconds}`;
  };

  return (
    <div className={`app ${mode}`}>
      <div className="container">
        <div className="modes">
          <button
            className={mode === "pomodoro" ? "active" : ""}
            onClick={() => switchMode("pomodoro")}
          >
            Pomodoro
          </button>
          <button
            className={mode === "shortBreak" ? "active" : ""}
            onClick={() => switchMode("shortBreak")}
          >
            Short Break
          </button>
          <button
            className={mode === "longBreak" ? "active" : ""}
            onClick={() => switchMode("longBreak")}
          >
            Long Break
          </button>
        </div>
        <div className="timer">
          <h1>{formatTime(time)}</h1>
        </div>
        <div className="controls">
          <button className="start-button" onClick={toggleTimer}>
            {isActive ? "PAUSE" : "START"}
          </button>
          {isActive && (
            <button className="reset-button" onClick={resetTimer}>
              RESET
            </button>
          )}
        </div>
        <div className="counter">
          <p>Sesi Selesai: {pomodoroCount}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
