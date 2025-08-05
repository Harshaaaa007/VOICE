// js/index.js
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('loginBtn').onclick = () => window.location.href = 'login.html';
  document.getElementById('registerBtn').onclick = () => window.location.href = 'register.html';

  const recognition = initializeRecognition(handleVoiceCommand);
  recognition.start();

  function handleVoiceCommand(command, recognition) {
    const lower = command.toLowerCase();
    if (lower.includes('login')) {
      window.location.href = 'login.html';
      speakAndResume('Navigating to login page.', recognition);
    } else if (lower.includes('register')) {
      window.location.href = 'register.html';
      speakAndResume('Navigating to registration page.', recognition);
    }
  }
});
