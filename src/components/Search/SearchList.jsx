import { useState } from "react";

const names = [
  "Pavan Kumar",
  "Rohit Sharma",
  "Virat Kohli",
  "Rahul Dravid",
  "Sachin Tendulkar",
  "MS Dhoni",
];

export default function SearchList() {
  const [query, setQuery] = useState("");

  const filtered = names.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  const highlightText = (text) => {
    if (!query) return text;

    const parts = text.split(new RegExp(`(${query})`, "gi"));

    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} className="highlight">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="section">
      <h2>Live Search</h2>

      <input
        placeholder="Search names..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <p className="result-count">
        Results: {filtered.length}
      </p>

      {filtered.length === 0 && <p>No matches found</p>}

      <ul>
        {filtered.map((name, index) => (
          <li key={index}>{highlightText(name)}</li>
        ))}
      </ul>
    </div>
  );
}
