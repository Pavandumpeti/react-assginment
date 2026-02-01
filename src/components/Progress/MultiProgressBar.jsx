import { useState } from "react";

export default function MultiProgressBar() {
  const [values, setValues] = useState([0, 0, 0]);

  const handleChange = (index, value) => {
    let val = Math.max(0, Math.min(100, value));
    const updated = [...values];
    updated[index] = val;
    setValues(updated);
  };

  const average = values.reduce((a, b) => a + b, 0) / values.length;

  let color = "orange";
  if (average < 40) color = "red";
  if (average > 70) color = "green";

  return (
    <div className="section">
      <h2>Progress Bar</h2>

      {values.map((val, i) => (
        <input
          key={i}
          type="number"
          value={val}
          onChange={(e) => handleChange(i, +e.target.value)}
        />
      ))}

      <div className="progress-container">
        <div
          className="progress-main"
          style={{ width: `${average}%`, backgroundColor: color }}
        ></div>
      </div>

      {values.map((val, i) => (
        <div
          key={i}
          className="sub-bar"
          style={{ width: `${val}%` }}
        ></div>
      ))}
    </div>
  );
}
