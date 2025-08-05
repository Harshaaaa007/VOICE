// js/appointment.js
document.addEventListener('DOMContentLoaded', () => {
  const recognition = initializeRecognition(handleVoiceCommand);
  recognition.start();

  function filterDoctors(specialty) {
    const rows = document.querySelectorAll("#doctorTable tbody tr");
    let found = false;
    rows.forEach(row => {
      const cell = row.cells[3].textContent.toLowerCase();
      const match = cell.includes(specialty.toLowerCase());
      row.style.display = match ? "" : "none";
      if (match) found = true;
    });
    if (!found) speakAndResume(`No doctors found for ${specialty}.`, recognition);
    else speakAndResume(`Showing doctors specialized in ${specialty}.`, recognition);
  }

  function bookDoctorByName(name) {
    const rows = document.querySelectorAll("#doctorTable tbody tr");
    let doctorFound = false;
    rows.forEach(row => {
      const doctorName = row.cells[0].textContent.toLowerCase();
      if (doctorName.includes(name.toLowerCase())) {
        doctorFound = true;
        row.querySelector('.book-btn').click();
        row.style.animation = 'pulseHighlight 1.5s';
      }
    });
    if (!doctorFound) speakAndResume(`Doctor ${name} not found.`, recognition);
  }

  function handleVoiceCommand(command, recognition) {
    const lower = command.toLowerCase().trim();
    if (lower.startsWith('show') || lower.includes('only')) {
      const specialty = lower.replace(/(show|only|doctors|please)/gi, '').trim();
      filterDoctors(specialty);
    } else if (lower.includes('book appointment with')) {
      const name = lower.replace('book appointment with', '').trim();
      bookDoctorByName(name);
    } else if (lower.includes('back to home')) {
      window.location.href = 'welcome.html';
      speakAndResume('Going to home page.', recognition);
    }
  }
});
