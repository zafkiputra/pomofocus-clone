import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [mode, setMode] = useState('pomodoro'); // 'pomodoro', 'shortBreak', 'longBreak'
  const [time, setTime] = useState(25 * 60); // Waktu dalam detik
  const [isActive, setIsActive] = useState(false);
  const [pomodoroCount, setPomodoroCount] = useState(0);

  // useEffect untuk menangani timer
  useEffect(() => {
    let interval = null;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(time => time - 1);
      }, 1000);
    } else if (isActive && time === 0) {
      // Saat timer selesai, otomatis ganti mode
      handleTimerEnd();
    } else {
      clearInterval(interval);
    }

    // Update judul tab browser dengan waktu
    document.title = `${formatTime(time)} - ${mode === 'pomodoro' ? 'Focus!' : 'Break'}`;
    
    return () => clearInterval(interval); // Cleanup interval saat komponen unmount
  }, [isActive, time]);

  const handleTimerEnd = () => {
    setIsActive(false);
    if (mode === 'pomodoro') {
      setPomodoroCount(pomodoroCount + 1);
      if ((pomodoroCount + 1) % 4 === 0) {
        switchMode('longBreak');
      } else {
        switchMode('shortBreak');
      }
    } else {
      switchMode('pomodoro');
    }
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    switchMode(mode); // Reset ke waktu default mode saat ini
  };

  const switchMode = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    if (newMode === 'pomodoro') {
      setTime(25 * 60);
    } else if (newMode === 'shortBreak') {
      setTime(5 * 60);
    } else {
      setTime(15 * 60);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes < 10 ? '0' : ''}${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  return (
    <div className={`app ${mode}`}>
      <div className="container">
        <div className="modes">
          <button className={mode === 'pomodoro' ? 'active' : ''} onClick={() => switchMode('pomodoro')}>
            Pomodoro
          </button>
          <button className={mode === 'shortBreak' ? 'active' : ''} onClick={() => switchMode('shortBreak')}>
            Short Break
          </button>
          <button className={mode === 'longBreak' ? 'active' : ''} onClick={() => switchMode('longBreak')}>
            Long Break
          </button>
        </div>
        <div className="timer">
          <h1>{formatTime(time)}</h1>
        </div>
        <div className="controls">
          <button className="start-button" onClick={toggleTimer}>
            {isActive ? 'PAUSE' : 'START'}
          </button>
          {isActive && <button className="reset-button" onClick={resetTimer}>RESET</button>}
        </div>
        <div className="counter">
          <p>Sesi Selesai: {pomodoroCount}</p>
        </div>
      </div>
    </div>
  );
}

export default App;