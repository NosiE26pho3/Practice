function sendMessage() {
  const input = document.getElementById("userMessage");
  const message = input.value.trim();
  if (!message) return;

  addMessage("user", message);
  input.value = "";

  setTimeout(() => {
    addMessage("bot", getBotResponse(message));
  }, 600); // typing delay
}

function getBotResponse(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
    return "Hi 👋 Welcome to Mamadi Digital Security 🔐. How can I assist you today?";
  }
  if (msg.includes("cyber")) {
    return "🔐 Our Cybersecurity services include risk assessments, threat detection, and security awareness training.";
  }
  if (msg.includes("it") || msg.includes("support")) {
    return "💻 We provide IT support including troubleshooting, installations, and system maintenance.";
  }
  if (msg.includes("training")) {
    return "📚 We offer cybersecurity awareness training for individuals and organizations.";
  }
  if (msg.includes("contact")) {
    return "📧 Contact us at info@mamadidigitalsecurity.co.za";
  }

  return "I can help with Cybersecurity, IT Support, or Awareness Training.";
}
