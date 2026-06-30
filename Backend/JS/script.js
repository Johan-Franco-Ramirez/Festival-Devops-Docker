const button = document.getElementById('actionButton');
const output = document.getElementById('output');

button.addEventListener('click', () => {
  const now = new Date();
  output.textContent = `¡Hola! Son las ${now.toLocaleTimeString()} del ${now.toLocaleDateString()}.`;
  button.textContent = '¡Gracias!';
});
