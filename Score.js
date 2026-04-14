const notices = [
  { text: "📢 Admissions Open for 2026 Batch!", color: "#ff4d4d" },
  { text: "🔥 Extra Math Classes on Sunday!", color: "#ff9800" },
  { text: "📘 Weekly Test Every Friday!", color: "#4caf50" },
  { text: "🏆 Improve Your Score with Practice Tests!", color: "#2196f3" }
];

let index = 0;

function showNotice() {
  const noticeBox = document.getElementById("notice");

  noticeBox.innerText = notices[index].text;
  noticeBox.style.color = notices[index].color;
  noticeBox.style.fontWeight = "bold";

  index++;

  if (index === notices.length) {
    index = 0;
  }
}

// auto change every 3 seconds
setInterval(showNotice, 3000);

// show first notice immediately
showNotice();


//===========================================================

// Math.random()
// 👉 Gives a random number like:
// 0.2, 0.5, 0.9

// notices.length
// 👉 Means how many items in list
// Here : 4 notices

// Math.random() * notices.length
// 👉 Gives number between : 0 to 3.999

// Math.floor(...)
// 👉 Removes decimal
// Example: 3.7 → 3 , 1.9 → 1

// Final result:
// 👉 Picks a random index:
// 0 or 1 or 2 or 3
// So one random message is selected.