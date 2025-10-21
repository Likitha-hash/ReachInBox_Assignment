import React, { useEffect, useState } from "react";
import { listEmails, getEmail, setLabel } from "./api";
import EmailList from "./components/EmailList";
import EmailDetail from "./components/EmailDetail";

export default function App() {
  const [emails, setEmails] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [q, setQ] = useState("");

  async function load() {
    const data = await listEmails(q);
    setEmails(data);
  }

  useEffect(() => {
    load();
  }, [q]);

  useEffect(() => {
    if (selected) getEmail(selected).then(setDetail);
  }, [selected]);

  async function handleLabel(label) {
    await setLabel(selected, label);
    await load();
    const e = await getEmail(selected);
    setDetail(e);
  }

  return (
    <div style={{ display: "flex", padding: 20, gap: 20 }}>
      <div style={{ width: "40%" }}>
        <h2>Emails</h2>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search..."
        />
        <EmailList emails={emails} onSelect={setSelected} selected={selected} />
      </div>
      <div style={{ flex: 1 }}>
        <EmailDetail email={detail} onLabel={handleLabel} />
      </div>
    </div>
  );
}
