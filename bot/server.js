import express from 'express';
import bodyParser from 'body-parser';
import { handleIncomingMessage } from './logic.js';

const app = express();
app.use(bodyParser.json());

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'WANGUKU_SECURE_TOKEN';

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('WEBHOOK_VERIFIED');
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  }
});

app.post('/webhook', async (req, res) => {
  const body = req.body;

  if (body.object === 'whatsapp_business_account') {
    for (const entry of body.entry) {
      for (const change of entry.changes) {
        if (change.value.messages && change.value.messages[0]) {
          const phone_number_id = change.value.metadata.phone_number_id;
          const from = change.value.messages[0].from;
          const msgBody = change.value.messages[0].text ? change.value.messages[0].text.body : '';

          await handleIncomingMessage(phone_number_id, from, msgBody);
        }
      }
    }
    res.status(200).send('EVENT_RECEIVED');
  } else {
    res.sendStatus(404);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Wanguku Chatbot Engine active on port ${PORT}`));