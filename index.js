let homeScoreBtnOne = document.getElementById("home-score-btn-1");
let homeScoreBtnTwo = document.getElementById("home-score-btn-2");
let homeScoreBtnThree = document.getElementById("home-score-btn-3");
let guestScoreBtnOne = document.getElementById("guest-score-btn-1");
let guestScoreBtnTwo = document.getElementById("guest-score-btn-2");
let guestScoreBtnThree = document.getElementById("guest-score-btn-3");

let homeScore = 0;
let guestScore = 0;

function increaseHomeScoreOne() {
  homeScore += 1;
  document.getElementById("home-score").textContent = homeScore;
}

function increaseHomeScoreTwo() {
  homeScore += 2;
  document.getElementById("home-score").textContent = homeScore;
}

function increaseHomeScoreThree() {
  homeScore += 3;
  document.getElementById("home-score").textContent = homeScore;
}

function increaseGuestScoreOne() {
  guestScore += 1;
  document.getElementById("guest-score").textContent = guestScore;
}

function increaseGuestScoreTwo() {
  guestScore += 2;
  document.getElementById("guest-score").textContent = guestScore;
}

function increaseGuestScoreThree() {
  guestScore += 3;
  document.getElementById("guest-score").textContent = guestScore;
}

function resetScores() {
  homeScore = 0;
  guestScore = 0;
  document.getElementById("home-score").textContent = homeScore;
  document.getElementById("guest-score").textContent = guestScore;
}
