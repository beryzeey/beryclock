const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const morningQuotes = [
  "Waking up in the morning is overrated, but waking up and go scrolling? wash your face first 😭🌅",
  "Breakfast is important, if you don't take a morning breakfast acid reflux will laugh. 🔥🖼️",
  "Progress from small things, and then continue to create joy (anjay). 🌄",
];

const afternoonQuotes = [
  "Keep going, you're doing great so far! (pro tip: dont login to valorant) 🌤️",
  "Its noon, my brain is on vacation, but my snack stash is working overtime.🍕😏",
  "If life gives you lemons at noon… make lemonade… or just squirt someone for fun.🍋😂",
];

const eveningQuotes = [
  "Evening vibes: pretending to be productive while actually staring at the ceiling. 🌇",
  "Dinner idea: eat first, apologize to my diet later 🥱🌅",
  "Nighttime thoughts: what if my bed secretly judges me for scrolling too long? 🛏️👀",
];

const nightQuotes = [
  "Rest is productive too. 🌙",
  "Let tomorrow worry about itself. 🌌",
  "Recharge mode: ON. 💤",
];

const container = document.getElementById("container");

function updateClock() {
  const now = new Date();
  let realHours = now.getHours();
  const getAMPM = realHours >= 12 ? "PM" : "AM";
  let hours = `${realHours % 12}`;
  hours = hours ? hours : 12;
  hours = hours.toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  if (realHours >= 4 && realHours <= 11) {
    document.getElementById("reminderText").textContent = "Good Morning! 🌄🔥";
    document.body.style.background = `linear-gradient(to bottom, #a1c4fd, #c2e9fb)`;
    container.style.background = `#6094EB`;
  } else if (realHours >= 11 && realHours <= 14) {
    document.getElementById("reminderText").textContent =
      "Good Afternoon! 🌅🌻";
    document.body.style.background = `linear-gradient(to bottom, #89f7fe, #66a6ff)`;
    container.style.background = `#44A0A6`;
  } else if (realHours >= 15 && realHours <= 18) {
    document.getElementById("reminderText").textContent = "Good Evening! 🌇🌤️";
    document.body.style.background = `linear-gradient(to bottom, #ff9a9e, #fad0c4)`;
    container.style.background = `#E3767A`;
  } else {
    document.getElementById("reminderText").textContent = "Good Night! 🌆🌙";
    document.body.style.background = `linear-gradient(to bottom, #2c3e50, #000000)`;
  }
  document.getElementById("clockText").textContent =
    `${hours}:${minutes}:${seconds} ${getAMPM}`;
  document.getElementById("dateText").textContent =
    `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

function updateQuoteByTime() {
  let quotePeriod;
  let quoteSelected;

  const now = new Date();
  let realHours = now.getHours();
  if (realHours >= 4 && realHours <= 10) {
    quotePeriod = "morning";
    quoteSelected = morningQuotes;
  } else if (realHours >= 11 && realHours <= 14) {
    quotePeriod = "afternoon";
    quoteSelected = afternoonQuotes;
  } else if (realHours >= 15 && realHours <= 18) {
    quotePeriod = "evening";
    quoteSelected = eveningQuotes;
  } else {
    quotePeriod = "night";
    quoteSelected = nightQuotes;
  }
  const savedPeriod = localStorage.getItem("savedPeriod");
  const savedQuotes = localStorage.getItem("savedQuotes");
  if (savedPeriod == quotePeriod && savedQuotes) {
    console.log("rawr");
    console.log(savedPeriod, quotePeriod);
    document.getElementById("quoteText").textContent = savedQuotes;
  } else {
    const randomIndex = Math.floor(Math.random() * quoteSelected.length);
    const newQuote = quoteSelected[randomIndex];
    localStorage.setItem("savedPeriod", quotePeriod);
    localStorage.setItem("savedQuotes", newQuote);
    document.getElementById("quoteText").textContent = newQuote;
  }
}

console.log(new Date());
updateClock();
setInterval(updateClock, 1000);
updateQuoteByTime();
setInterval(updateQuoteByTime, 60000);
