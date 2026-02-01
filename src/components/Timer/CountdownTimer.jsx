import { useState, useEffect } from "react";

export default function CountdownTimer() {
  const [inputTime, setInputTime] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10);
  const [status, setStatus] = useState("Stopped");

  useEffect(() => {
    let timer;

    if (status === "Running") {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            setStatus("Completed");
            return 0;
          }
          return prev - 0.01;
        });
      }, 10);
    }

    return () => clearInterval(timer);
  }, [status]);

  return (
    <div className="section">
      <h2>Countdown Timer</h2>

      <input
        type="number"
        disabled={status === "Running"}
        value={inputTime}
        onChange={(e) => setInputTime(+e.target.value)}
      />

      <div className="timer-display">
        {timeLeft.toFixed(2)} sec
      </div>

      <p>Status: {status}</p>

      {status !== "Completed" && (
        <button
          onClick={() => {
            setTimeLeft(inputTime);
            setStatus("Running");
          }}
        >
          Start
        </button>
      )}

      <button onClick={() => setStatus("Paused")}>Pause</button>
      <button onClick={() => setStatus("Running")}>Resume</button>

      <button
        onClick={() => {
          setTimeLeft(inputTime);
          setStatus("Stopped");
        }}
      >
        Reset
      </button>

      {status === "Completed" && <h3>Time's up!</h3>}
    </div>
  );
}
