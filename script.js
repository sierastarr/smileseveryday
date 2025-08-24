let lastMessage = null;

const cards = {
  down: [
    "You're doing better than you think 💛",
    "It's okay to rest. You deserve peace.",
    "You are not alone in this moment.",
    "It's okay to feel this way. Focus on your breath 💨",
    "Do something that makes you feel happy. Talk to someone who makes you happy 💛"
  ],
  stressed: [
    "Pause. Breathe. You’ve got this.",
    "You’ve survived 100% of your hard days so far 💪",
    "Progress, not perfection.",
    "Focus on your breath.",
    "Do something that takes your mind off things 🌱"
  ],
  anxious: [
    "Right now, you are safe.",
    "You can take things one step at a time.",
    "Let the worry pass like a cloud. ☁️",
    "Focus on your breath 💨",
    "Think about something that makes you smile — a place, a memory, or a person. ❤️"
  ],
  lonely: [
    "You are valued and appreciated, even if you feel alone.",
    "Try reaching out to someone you trust; connection helps.",
    "It's okay to feel lonely. You are not alone in this feeling.",
    "Remember, your feelings are valid and temporary.",
    "Take a moment to care for yourself with kindness 💛"
  ],
  suicidal: [
    "Please stay. The world needs you here ❤️ (Crisis line: 988 (US) — Please reach out. You are worthy of support)",
    "You matter. You are loved. You are not alone. (Crisis line: 988 (US) — Please reach out. You are worthy of support)",
    "Think about everything you have. Everything you could be leaving behind. Think about the people that love you ❤️ (Crisis line: 988 (US) — Please reach out. You are worthy of support)",
    "You matter. Stay strong 💪 (Crisis line: 988 (US) — Please reach out. You are worthy of support)"
  ]
};

function generateCard(mood) {
  const moodCards = cards[mood];
  if (!moodCards) return;

  let message;
  do {
    const randomIndex = Math.floor(Math.random() * moodCards.length);
    message = moodCards[randomIndex];
  } while (message === lastMessage && moodCards.length > 1);

  lastMessage = message;

  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = `<div class="card">${message}</div>`;
}
