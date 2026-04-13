// Thames Water Agentic Website — Frontend JS

const API_URL = '/api/chat';

let conversationHistory = [];
let isLoading = false;

// ─── GET USER FROM URL ──────────────────────────────────────────
// Pulls ?user=X from address bar. Defaults to 0 (Sarah Johnson)
function getUserIndex() {
  const urlParams = new URLSearchParams(window.location.search);
  const userParam = urlParams.get('user');
  return userParam ? parseInt(userParam) : 0;
}

// ─── SEND MESSAGE ───────────────────────────────────────────────
async function sendMessage() {
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if (!text || isLoading) return;

  isLoading = true;
  document.getElementById('sendBtn').disabled = true;

  input.value = '';
  input.style.height = '42px';

  appendUserMsg(text);
  showTyping();

  conversationHistory.push({ role: 'user', content: text });

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        messages: conversationHistory,
        userIndex: getUserIndex() // Added: Sends current user to backend
      })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `HTTP ${res.status}`);
    }

    const data = await res.json();
    const reply = data.reply || "Sorry, I didn't get a response. Please try again.";

    removeTyping();
    conversationHistory.push({ role: 'assistant', content: reply });
    appendAgentMsg(reply);

  } catch (err) {
    removeTyping();
    console.error('Chat error:', err);
    appendAgentMsg(
      "I'm having trouble connecting to the local agent right now. Please check if your Vercel function is running correctly."
    );
  }

  isLoading = false;
  document.getElementById('sendBtn').disabled = false;
  document.getElementById('userInput').focus();
}

// ─── APPEND MESSAGES ────────────────────────────────────────────
function appendUserMsg(text) {
  const container = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `
    <div class="msg-avatar user">U</div>
    <div class="msg-content">
      <div class="msg-bubble">${escapeHtml(text)}</div>
    </div>
  `;
  container.appendChild(div);
  scrollBottom();
}

function appendAgentMsg(text) {
  const container = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'msg agent';
  div.innerHTML = `
    <div class="msg-avatar agent">TW</div>
    <div class="msg-content">
      <div class="msg-bubble">${renderMarkdown(text)}</div>
    </div>
  `;
  container.appendChild(div);
  scrollBottom();
}

function showTyping() {
  const container = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'msg agent';
  div.id = 'typing';
  div.innerHTML = `
    <div class="msg-avatar agent">TW</div>
    <div class="msg-content">
      <div class="typing-bubble">
        <div class="td"></div><div class="td"></div><div class="td"></div>
      </div>
    </div>
  `;
  container.appendChild(div);
  scrollBottom();
}

function removeTyping() {
  const el = document.getElementById('typing');
  if (el) el.remove();
}

function scrollBottom() {
  const c = document.getElementById('messages');
  c.scrollTop = c.scrollHeight;
}

// ─── QUICK SEND ─────────────────────────────────────────────────
function sendQuick(text) {
  document.getElementById('userInput').value = text;
  sendMessage();
}

function sidebarClick(el, text) {
  document.querySelectorAll('.sb-item').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  sendQuick(text);
}

// ─── CLEAR CHAT ─────────────────────────────────────────────────
function clearChat() {
  conversationHistory = [];
  const container = document.getElementById('messages');
  container.innerHTML = `
    <div class="msg agent">
      <div class="msg-avatar agent">TW</div>
      <div class="msg-content">
        <div class="msg-bubble">
          Chat history cleared. How can I help you with your account today?
        </div>
        <div class="msg-suggestions">
          <button class="sugg-btn" onclick="sendQuick('Pay my bill')">Pay my bill</button>
          <button class="sugg-btn" onclick="sendQuick('Submit meter reading')">Meter reading</button>
          <button class="sugg-btn" onclick="sendQuick('Report a problem')">Report problem</button>
          <button class="sugg-btn" onclick="sendQuick('Show my account')">My account</button>
        </div>
      </div>
    </div>
  `;
}

// ─── UTILS ──────────────────────────────────────────────────────
function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = '42px';
  el.style.height = Math.min(el.scrollHeight, 130) + 'px';
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderMarkdown(text) {
  return text
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Headers
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    // Unordered lists
    .replace(/^[-•] (.+)$/gm, '<li>$1</li>')
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    // Line breaks to paragraphs
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    // Wrap in paragraph if not already block
    .replace(/^(?!<[hup]|<li|<br)(.+)/, '<p>$1</p>');
}

// ─── NAV LINKS ──────────────────────────────────────────────────
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    const section = link.dataset.section;
    const queries = {
      home: 'Show me a summary of my account',
      account: 'Show me my full account details, bill, and meter reading',
      help: 'What help and advice services are available?',
      about: 'Tell me about Thames Water'
    };
    if (queries[section]) sendQuick(queries[section]);
  });
});