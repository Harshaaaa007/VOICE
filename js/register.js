// js/register.js
document.addEventListener('DOMContentLoaded', () => {
  const recognition = initializeRecognition(handleVoiceCommand);
  recognition.start();

  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value;

    // Send registration data to backend
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const result = await response.json();

    if (result.success) {
      document.getElementById('message').textContent = "Registration successful! Redirecting to login...";
      speakAndResume("Registration successful! Redirecting to login.", recognition);
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);
    } else {
      document.getElementById('message').textContent = result.message;
      speakAndResume(result.message, recognition);
    }
  });

  function handleVoiceCommand(command, recognition) {
    const lower = command.toLowerCase().trim();
    if (lower.startsWith('enter username')) {
      const username = lower.replace('enter username', '').trim();
      document.querySelector('input[name="username"]').value = username;
      speakAndResume(`Username set to ${username} for registration.`, recognition);
    } else if (lower.startsWith('enter password')) {
      const password = lower.replace('enter password', '').trim();
      document.querySelector('input[name="password"]').value = password;
      speakAndResume('Password set for registration.', recognition);
    } else if (lower === 'register' || lower === 'regester') {
      document.getElementById('registerForm').requestSubmit();
      speakAndResume('Registering your account.', recognition);
    } else if (lower.includes('login')) {
      window.location.href = 'login.html';
      speakAndResume('Navigating to login page.', recognition);
    }
  }
});
