async function sendMessage() {
  const input = document.getElementById('userInput');
  const message = input.value.trim();
  if (!message) return;

  addMessage('user', message);
  input.value = '';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, userId: 'user1' })
    });
    const data = await res.json();
    addMessage('bot', data.reply);
  } catch (e) {
    addMessage('bot', 'Erro de conexão com o servidor.');
  }
}

function addMessage(sender, text) {
  const messages = document.getElementById('messages');
  const div = document.createElement('div');
  div.style.margin = '8px 0';
  div.style.padding = '8px';
  div.style.borderRadius = '8px';
  div.style.maxWidth = '80%';
  div.style.background = sender === 'user' ? '#dcf8c6' : '#f1f1f1';
  div.style.marginLeft = sender === 'user' ? 'auto' : '0';
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}
