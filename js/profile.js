// js/profile.js
document.addEventListener('DOMContentLoaded', () => {
  const recognition = initializeRecognition(handleVoiceCommand);
  recognition.start();

  function showSection(section) {
    document.querySelectorAll('.profile-section').forEach(div => div.classList.remove('active'));
    document.getElementById(section + 'Section').classList.add('active');
    document.querySelectorAll('.section-tabs button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(section + 'Tab').classList.add('active');
  }

  document.getElementById('appointmentsTab').onclick = () => showSection('appointments');
  document.getElementById('ordersTab').onclick = () => showSection('orders');
  document.getElementById('reportsTab').onclick = () => showSection('reports');
  document.getElementById('logoutBtn').onclick = () => {
    localStorage.removeItem('username');
    window.location.href = 'index.html';
  };

  function handleVoiceCommand(command, recognition) {
    const lower = command.toLowerCase().trim();
    if (lower.includes('appointments')) {
      showSection('appointments');
      speakAndResume('Showing your appointments.', recognition);
    } else if (lower.includes('orders')) {
      showSection('orders');
      speakAndResume('Showing your orders.', recognition);
    } else if (lower.includes('reports')) {
      showSection('reports');
      speakAndResume('Showing your reports.', recognition);
    } else if (lower.includes('home')) {
      window.location.href = 'welcome.html';
      speakAndResume('Going to home page.', recognition);
    } else if (lower.includes('logout')) {
      localStorage.removeItem('username');
      window.location.href = 'index.html';
      speakAndResume('Logging you out.', recognition);
    } else if (lower.includes('help')) {
      speakAndResume('You can say: show my appointments, show my orders, show my reports, go to home, or logout.', recognition);
    }
  }
});
