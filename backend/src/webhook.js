import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

export async function triggerWebhook(email) {
  try {
    if (!process.env.WEBHOOK_SITE_URL) return;
    await axios.post(process.env.WEBHOOK_SITE_URL, email);
    console.log('✅ Webhook triggered for Interested email');
  } catch (err) {
    console.error('❌ Webhook error:', err.message);
  }
}
