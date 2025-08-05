// js/shared.js
const synth = window.speechSynthesis;

function speakAndResume(text, recognition) {
  if (synth.speaking) synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.onend = () => recognition && recognition.start();
  utterance.onerror = () => recognition && recognition.start();
  synth.speak(utterance);
}

function initializeRecognition(callback) {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-IN';
  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript;
    callback(command, recognition);
  };
  recognition.onend = () => recognition.start();
  recognition.onerror = () => speakAndResume('Sorry, I did not catch that. Please try again.', recognition);
  return recognition;
}
