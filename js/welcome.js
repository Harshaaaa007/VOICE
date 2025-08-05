// js/welcome.js
document.addEventListener('DOMContentLoaded', () => {
  const recognition = initializeRecognition(handleVoiceCommand);
  recognition.start();

  document.getElementById('logoutBtn').onclick = () => {
    localStorage.removeItem('username');
    window.location.href = 'index.html';
  };

  function handleVoiceCommand(command, recognition) {
    const lower = command.toLowerCase();
    if (lower.includes('book appointment')) {
      window.location.href = 'appointment.html';
      speakAndResume('Navigating to appointment booking.', recognition);
    } else if (lower.includes('pharmacy')) {
      window.location.href = 'pharmacy.html';
      speakAndResume('Navigating to pharmacy.', recognition);
    } else if (lower.includes('profile')) {
      window.location.href = 'profile.html';
      speakAndResume('Navigating to profile.', recognition);
    } else if (lower.includes('logout')) {
      localStorage.removeItem('username');
      window.location.href = 'index.html';
      speakAndResume('Logging out.', recognition);
    }
  }
});
