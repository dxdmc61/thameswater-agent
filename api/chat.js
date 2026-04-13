const TEST_CUSTOMERS = [
  {
    name: "Sarah Johnson",
    account: "TW-2847391",
    address: "14 Maple Grove, London, SW6 4RT",
    bill: 89.42,
    dueDate: "28 April 2026",
    status: "Active",
    meter: { last: 1847, date: "10 March 2026", serial: "M-448291" },
    usage: { avg: 8.1, trend: "Stable" },
    priority: false
  },
  {
    name: "Marcus Chen",
    account: "TW-1122334",
    address: "88 Canary Wharf, London, E14 5AB",
    bill: 210.15,
    dueDate: "15 April 2026",
    status: "Arrears", // Good for testing debt/financial help logic
    meter: { last: 4502, date: "01 March 2026", serial: "M-992001" },
    usage: { avg: 15.4, trend: "High" },
    priority: false
  },
  {
    name: "Elena Rodriguez",
    account: "TW-5566778",
    address: "32 Riverside Walk, Reading, RG1 2PN",
    bill: 45.20,
    dueDate: "02 May 2026",
    status: "Active",
    meter: { last: 890, date: "20 March 2026", serial: "M-112233" },
    usage: { avg: 4.2, trend: "Low" },
    priority: true // Testing Priority Services Register responses
  },
  {
    name: "David Thompson",
    account: "TW-9988776",
    address: "5 High Street, Oxford, OX1 4BJ",
    bill: 0.00,
    dueDate: "N/A",
    status: "Moving Out", // Testing "Moving Home" logic
    meter: { last: 3120, date: "05 April 2026", serial: "M-776655" },
    usage: { avg: 9.0, trend: "Stable" },
    priority: false
  },
  {
    name: "Priya Patel",
    account: "TW-4433221",
    address: "217 Uxbridge Road, London, W12 7JD",
    bill: 112.30,
    dueDate: "20 April 2026",
    status: "Active",
    meter: { last: 2155, date: "12 February 2026", serial: "M-554433" }, // Overdue reading
    usage: { avg: 11.5, trend: "Rising" },
    priority: false
  },
  {
    name: "James Wilson",
    account: "TW-8877665",
    address: "Apartment 4, Sky Tower, Slough, SL1 1TT",
    bill: 32.10,
    dueDate: "30 April 2026",
    status: "Unmetered", // Testing fixed-rate/unmetered logic
    meter: { last: null, date: null, serial: "UNM-001" },
    usage: { avg: 10.2, trend: "N/A" },
    priority: false
  },
  {
    name: "Linda Harrison",
    account: "TW-2211443",
    address: "6 Green Lane, Guildford, GU2 7WW",
    bill: 15.00,
    dueDate: "10 May 2026",
    status: "Credit", // Customer has overpaid
    meter: { last: 1420, date: "25 March 2026", serial: "M-667788" },
    usage: { avg: 7.8, trend: "Stable" },
    priority: true
  },
  {
    name: "Samuel Okafor",
    account: "TW-6655443",
    address: "102 Brixton Road, London, SW9 6AA",
    bill: 95.00,
    dueDate: "18 April 2026",
    status: "Active",
    meter: { last: 560, date: "02 April 2026", serial: "M-334422" },
    usage: { avg: 12.1, trend: "Anomalous High" }, // Testing leak detection logic
    priority: false
  },
  {
    name: "Chloe Beaumont",
    account: "TW-3344556",
    address: "The Old Rectory, Windsor, SL4 1PD",
    bill: 156.40,
    dueDate: "25 April 2026",
    status: "Active",
    meter: { last: 9842, date: "14 March 2026", serial: "M-889900" },
    usage: { avg: 14.2, trend: "Stable" },
    priority: false
  },
  {
    name: "Arthur Jenkins",
    account: "TW-7788990",
    address: "Care Home Suite 1, Richmond, TW10 6AF",
    bill: 25.00,
    dueDate: "01 May 2026",
    status: "Active",
    meter: { last: 120, date: "10 March 2026", serial: "M-001122" },
    usage: { avg: 3.1, trend: "Low" },
    priority: true
  }
];
module.exports = async function handler(req, res) {
  // CORS Headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { messages, userIndex } = req.body;
  
  // LOGIC: Use provided index, otherwise default to Sarah [0]
  const idx = (userIndex !== undefined && userIndex < TEST_CUSTOMERS.length) ? userIndex : 0;
  const user = TEST_CUSTOMERS[idx];

  const userMessage = messages[messages.length - 1].content.toLowerCase();
  let reply = "";

  // Reference Generator
  const ref = () => `TW-2026-${Math.floor(100000 + Math.random() * 900000)}`;

  // Agentic Routing
  if (userMessage.includes("who am i") || userMessage.includes("account details")) {
    reply = `You are logged in as **${user.name}**. \n- **Account:** ${user.account} \n- **Address:** ${user.address} \n- **Status:** ${user.status}`;
  } 
  else if (userMessage.includes("bill") || userMessage.includes("pay")) {
    if (user.status === "Arrears") {
      reply = `Hi **${user.name}**, I see an outstanding balance of **£${user.bill}**. Since your account is in arrears, would you like to set up a payment plan or pay in full now?`;
    } else {
      reply = `Your current balance for **${user.address}** is **£${user.bill}**, due on **${user.dueDate}**. I can process this via your registered Direct Debit now. Shall I proceed?`;
    }
  } 
  else if (userMessage.includes("meter") || userMessage.includes("reading")) {
    reply = `The meter for **${user.address}** (Serial: ${user.meter.serial}) showed **${user.meter.last} m³** on ${user.meter.date}. Please enter your new reading below.`;
  }
  else if (userMessage.includes("leak") || userMessage.includes("problem")) {
    reply = `I've logged a report for **${user.address}**. A technician is assigned. \n\n**Ref: ${ref()}**`;
  }
  else {
    reply = `Hello **${user.name}**! I'm your Thames Water Agent. How can I help you today with your account at **${user.address}**?`;
  }

  return res.status(200).json({ reply });
};