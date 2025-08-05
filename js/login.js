// js/login.js
document.addEventListener('DOMContentLoaded', () => {
  const recognition = initializeRecognition(handleVoiceCommand);
  recognition.start();

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Send login data to backend
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const result = await response.json();

    if (result.success) {
      localStorage.setItem('username', username);
      window.location.href = 'welcome.html';
    } else {
      document.getElementById('message').textContent = result.message;
      speakAndResume('Invalid username or password. Please try again.', recognition);
    }
  });

  function handleVoiceCommand(command, recognition) {
    const lower = command.toLowerCase().trim();
    if (lower.startsWith('enter username')) {
      const username = lower.replace('enter username', '').trim();
      document.querySelector('input[name="username"]').value = username;
      speakAndResume(`Username set to ${username} for login.`, recognition);
    } else if (lower.startsWith('enter password')) {
      const password = lower.replace('enter password', '').trim();
      document.querySelector('input[name="password"]').value = password;
      speakAndResume('Password set for login.', recognition);
    } else if (lower === 'login' || lower === 'log in') {
      document.getElementById('loginForm').requestSubmit();
      speakAndResume('Logging you in.', recognition);
    } else if (lower.includes('register')) {
      window.location.href = 'register.html';
      speakAndResume('Navigating to registration page.', recognition);
    }
  }
});
