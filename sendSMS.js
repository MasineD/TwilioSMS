import dotenv from 'dotenv';
import twilio from 'twilio';

dotenv.config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function sendSMS(body) {
  const msgOptions = {
    from: '+19452708203', // Your Twilio number
    to: '+27726977805',   // Recipient's phone number
    body: body
  };

  try {
    const message = await client.messages.create(msgOptions);
    console.log(`Message sent: ${message.sid}`);
  } catch (error) {
    console.error('Error sending SMS:', error);
  }
}

sendSMS('Hey babe, I love you Slindile!');
