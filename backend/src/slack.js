import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

export async function sendSlackNotification(email) {
  try {
    if (!process.env.SLACK_WEBHOOK_URL) return;
    const text = `📩 New *Interested* email from ${email.sender}\nSubject: ${email.subject}`;
    await axios.post(process.env.SLACK_WEBHOOK_URL, { text });
    console.log('✅ Slack notification sent');
  } catch (err) {
    console.error('❌ Slack error:', err.message);
  }
}
