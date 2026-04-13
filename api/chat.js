// Local Database (Simulated Sarah Johnson Data)
const CUSTOMER_DATA = {
  name: "Sarah Johnson",
  account: "TW-2847391",
  address: "14 Maple Grove, London, SW6 4RT",
  bill: 89.42,
  dueDate: "28 April 2026",
  meter: { last: 1847, date: "10 March 2026", serial: "M-448291" },
  usage: { jan: 8.2, feb: 7.9, mar: 8.4 },
  rates: { water: 1.68, waste: 1.34 }
};

module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { messages } = req.body;
  const userMessage = messages[messages.length - 1].content.toLowerCase();
  let reply = "";

  const ref = () => `TW-2026-${Math.floor(100000 + Math.random() * 900000)}`;

  // 10-Service Logic Engine
  if (userMessage.includes("bill") || userMessage.includes("pay")) {
      reply = `Hello **${CUSTOMER_DATA.name}**. Your current bill for **${CUSTOMER_DATA.address}** is **£${CUSTOMER_DATA.bill}**, due on **${CUSTOMER_DATA.dueDate}**. \n\nI have successfully processed a payment from your registered Direct Debit. \n\n**Confirmation: ${ref()}**`;
  } 
  else if (userMessage.includes("meter") || userMessage.includes("reading")) {
      reply = `Your last recorded reading was **${CUSTOMER_DATA.meter.last} m³** on ${CUSTOMER_DATA.meter.date}. I've opened the portal for your new reading. Please enter the numbers from your dial (Serial: ${CUSTOMER_DATA.meter.serial}).`;
  } 
  else if (userMessage.includes("leak") || userMessage.includes("burst") || userMessage.includes("problem")) {
      reply = `I'm sorry to hear there's a problem. I've logged a report for area **SW6**. A technician will investigate within 4 hours. \n\n**Emergency Ref: ${ref()}** \n\nIf this is a major burst, call 0800 316 9800.`;
  } 
  else if (userMessage.includes("move") || userMessage.includes("moving")) {
      reply = "I can help with your move! Are you moving out of Maple Grove, or moving into a new Thames Water property?";
  } 
  else if (userMessage.includes("priority") || userMessage.includes("help") || userMessage.includes("register")) {
      reply = "We offer a **Priority Services Register** for customers who need extra support (medical, mobility, or age-related). Would you like me to sign you up today?";
  } 
  else if (userMessage.includes("save") || userMessage.includes("usage") || userMessage.includes("tips")) {
      reply = `Your average usage is **8.1m³**, which is better than the regional average of 10.2m³! To save more, I can send you a free **eco-showerhead** or tap inserts. Should I post these to Maple Grove?`;
  }
  else if (userMessage.includes("infrastructure") || userMessage.includes("investment") || userMessage.includes("about")) {
      reply = "Thames Water is currently undergoing a **£19.8bn investment** upgrade to improve pipe resilience and reduce leakage across London and the Thames Valley.";
  }
  else {
      reply = `Hi ${CUSTOMER_DATA.name}! I'm your Thames Water Agent. I can help you **pay your bill**, **submit a meter reading**, **report a leak**, or **manage your account**. What can I do for you?`;
  }

  // Return the response in the format your frontend expects
  return res.status(200).json({ reply });
};