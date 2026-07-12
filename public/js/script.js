async function sendMessage() {
  const input = document.getElementById('userInput') || document.getElementById('messageInput');
  const messagesDiv = document.getElementById('messages');
  
  if (!input || !messagesDiv) return;
  const text = input.value.trim();
  if (!text) return;
  
  messagesDiv.innerHTML += `<p><strong>Você:</strong> ${text}</p>`;
  input.value = '';
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
  
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, userId: 'usuario_local' })
    });
    const data = await response.json();
    messagesDiv.innerHTML += `<p><strong>Agente:</strong> ${data.reply}</p>`;
  } catch (error) {
    messagesDiv.innerHTML += `<p style="color:red;"><strong>Erro:</strong> Falha na comunicação.</p>`;
  }
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('userInput') || document.getElementById('messageInput');
  if (input) {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        sendMessage();
      }
    });
  }
});
