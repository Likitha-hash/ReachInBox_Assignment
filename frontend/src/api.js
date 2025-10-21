import axios from "axios";
const BASE = "http://localhost:4000";

export async function listEmails(q) {
  const res = await axios.get(`${BASE}/api/emails`, { params: { q } });
  return res.data;
}

export async function getEmail(id) {
  const res = await axios.get(`${BASE}/api/emails/${id}`);
  return res.data;
}

export async function setLabel(id, label) {
  await axios.post(`${BASE}/api/emails/${id}/label`, { label });
}
