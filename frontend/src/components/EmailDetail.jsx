import React from "react";

export default function EmailDetail({ email, onLabel }) {
  if (!email) return <div>Select an email to view</div>;

  return (
    <div style={{ padding: 10 }}>
      <h2>{email.subject}</h2>
      <p>
        <b>From:</b> {email.from_address}
      </p>
      <pre>{email.body}</pre>

      <div>
        <button onClick={() => onLabel("Interested")}>Interested</button>
        <button onClick={() => onLabel("Not Interested")}>Not Interested</button>
        <button onClick={() => onLabel("Spam")}>Spam</button>
      </div>
    </div>
  );
}
