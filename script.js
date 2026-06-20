const form = document.querySelector("#chatForm");
const input = document.querySelector("#chatInput");
const messages = document.querySelector("#messages");

const replies = [
  "Good question. I would first explain the concept in simple words, then show one example, and finally suggest a short practice task.",
  "This topic can be broken into three parts: definition, real-life example, and exam-style answer. Start with the basics, then revise with notes.",
  "Based on your learning history, I recommend revising the fundamentals and watching one short video before attempting practice questions.",
  "Here is a student-friendly explanation: focus on the main idea first, then connect it with formulas, diagrams, or examples."
];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return;

  addMessage(question, "user");
  input.value = "";

  setTimeout(() => {
    const reply = replies[Math.floor(Math.random() * replies.length)];
    addMessage(reply, "bot");
  }, 400);
});

function addMessage(text, type) {
  const bubble = document.createElement("div");
  bubble.className = `msg ${type}`;
  bubble.textContent = text;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}
