async function sendMessage() {
  const input = document.getElementById('userInput');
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
    messagesDiv.innerHTML += `<p><strong>Al-ex:</strong> ${data.reply}</p>`;
  } catch (error) {
    messagesDiv.innerHTML += `<p style="color:red;"><strong>Erro:</strong> Falha na comunicação com o Al-ex.</p>`;
  }
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

async function salvarConfiguracaoEstacionamento() {
  const parkingName = document.getElementById('parkingName').value;
  const cnpj = document.getElementById('cnpj').value;
  const slots = document.getElementById('slots').value;
  
  const nomes = document.querySelectorAll('.srv-nome');
  const precos = document.querySelectorAll('.srv-preco');
  
  let services = [];
  nomes.forEach((el, index) => {
    if (el.value) {
      services.push({ nome: el.value, preco: precos[index].value });
    }
  });

  try {
    const response = await fetch('/api/parking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ parkingName, cnpj, slots, services })
    });
    const data = await response.json();
    alert(data.message);
  } catch (error) {
    alert("Erro ao enviar dados para a base de conhecimento.");
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('userInput');
  if (input) {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        sendMessage();
      }
    });
  }
});
