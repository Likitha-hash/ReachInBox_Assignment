import React from "react";

export default function EmailList({ emails, onSelect, selected }) {
  return (
    <div>
      {emails.map((e) => (
        <div
          key={e.id}
          onClick={() => onSelect(e.id)}
          style={{
            padding: 10,
            border: "1px solid #ccc",
            marginBottom: 8,
            background: selected === e.id ? "#eef" : "#fff",
            cursor: "pointer",
          }}
        >
          <b>{e.subject}</b>
          <div>{e.from_address}</div>
          <div>Label: {e.label}</div>
        </div>
      ))}
    </div>
  );
}
