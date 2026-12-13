import axios from 'axios';

const userSessions = {};

// Language configurations - loaded from environment or defaults
const SYSTEM_PROMPTS = {
  EN: {
    welcome: "Jambo! Welcome to Wanguku's Tipps 🐔.\nChoose an option:\n1. Breeds Guide\n2. Vaccine Schedule\n3. Budget Estimator\n4. Where to Buy Feed/Chicks\n\nType 'language' to change language anytime.",
    vetWarning: "⚠️ Note: I am an automated helper, not a licensed vet. For serious flock illness, please contact your local County Veterinary Officer.",
    supplierLinks: `Here are verified Kenyan suppliers:\n- Chicks: ${process.env.SUPPLIER_LINK_CHICKS || '[SUPPLIER_LINK_CHICKS]'}\n- Feeds: ${process.env.SUPPLIER_LINK_FEEDS || '[SUPPLIER_LINK_FEEDS]'}\n- Vaccines: ${process.env.SUPPLIER_LINK_VACCINES || '[SUPPLIER_LINK_VACCINES]'}`
  },
  SW: {
    welcome: "Jambo! Karibu Wanguku's Tipps 🐔.\nChagua huduma:\n1. Mwongozo wa Aina za Kuku\n2. Ratiba ya Chanjo\n3. Kukadiria Bajeti\n4. Mahali pa Kuonja/Kununua\n\nAndika 'lugha' kubadilisha lugha muda wowote.",
    vetWarning: "⚠️ Kumbuka: Mimi ni msaidizi wa mtandao, sio daktari wa wanyama. Kwa magonjwa hatari, tafadhali tafuta vet wa eneo lako.",
    supplierLinks: `Pata wauzaji wa kuaminika hapa:\n- Vifaranga: ${process.env.SUPPLIER_LINK_CHICKS || '[SUPPLIER_LINK_CHICKS]'}\n- Chakula: ${process.env.SUPPLIER_LINK_FEEDS || '[SUPPLIER_LINK_FEEDS]'}\n- Chanjo: ${process.env.SUPPLIER_LINK_VACCINES || '[SUPPLIER_LINK_VACCINES]'}`
  },
  SHENG: {
    welcome: "Sasa! Karibu Wanguku's Tipps 🐔.\nForm ni gani today?\n1. Breeds za kuku\n2. Calendar ya Chanjo\n3. Piga Hesabu ya Bajeti\n4. Mahali pa kubuy Feeds/Kuku\n\nType 'lugha' anytime ukitaka kubadilisha language.",
    vetWarning: "⚠️ Ilani: Mimi ni bot, sio vet. Kuku wakizidiwa na ugonjwa, cheki vet wa mtaa haraka sana.",
    supplierLinks: `Cheki ma-supplier wajanja hapa:\n- Kuku: ${process.env.SUPPLIER_LINK_CHICKS || '[SUPPLIER_LINK_CHICKS]'}\n- Feeds: ${process.env.SUPPLIER_LINK_FEEDS || '[SUPPLIER_LINK_FEEDS]'}\n- Dawa: ${process.env.SUPPLIER_LINK_VACCINES || '[SUPPLIER_LINK_VACCINES]'}`
  }
};

export async function handleIncomingMessage(phoneId, from, text) {
  const input = text.trim().toLowerCase();

  if (!userSessions[from]) {
    userSessions[from] = { lang: 'EN', step: 'MAIN_MENU' };
  }
  const session = userSessions[from];

  // Switch language command
  if (input === 'language' || input === 'lugha' || input === 'lang') {
    session.step = 'SELECT_LANG';
    await sendWhatsAppMessage(phoneId, from, "Select Language / Chagua Lugha:\n1. English\n2. Kiswahili\n3. Sheng");
    return;
  }

  // Set language selection
  if (session.step === 'SELECT_LANG') {
    if (input === '1') session.lang = 'EN';
    else if (input === '2') session.lang = 'SW';
    else if (input === '3') session.lang = 'SHENG';
    session.step = 'MAIN_MENU';
    await sendWhatsAppMessage(phoneId, from, SYSTEM_PROMPTS[session.lang].welcome);
    return;
  }

  // Symptom checker response
  if (input.includes('sneeze') || input.includes('kohoa') || input.includes('stuck') || input.includes('sick')) {
    const responseText = `${SYSTEM_PROMPTS[session.lang].vetWarning}\n\nCommon signs of respiratory issues include Newcastle or CRD. Ensure good house ventilation and seek vet diagnosis.`;
    await sendWhatsAppMessage(phoneId, from, responseText);
    return;
  }

  // Referral links menu option
  if (input === '4' || input.includes('buy') || input.includes('nunua')) {
    await sendWhatsAppMessage(phoneId, from, SYSTEM_PROMPTS[session.lang].supplierLinks);
    return;
  }

  // Default menu response
  await sendWhatsAppMessage(phoneId, from, SYSTEM_PROMPTS[session.lang].welcome);
}

async function sendWhatsAppMessage(phoneId, to, bodyText) {
  const token = process.env.WHATSAPP_TOKEN;
  if (!token) {
    console.log(`[BOT SIMULATION to ${to}]: ${bodyText}`);
    return;
  }

  try {
    await axios.post(
      `https://graph.facebook.com/v18.0/${phoneId}/messages`,
      {
        messaging_product: 'whatsapp',
        to: to,
        text: { body: bodyText }
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
  } catch (error) {
    console.error('WhatsApp API Error:', error.response ? error.response.data : error.message);
  }
}