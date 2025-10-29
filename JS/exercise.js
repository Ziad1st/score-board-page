let homeScore = 0
let guestScore = 0

let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")

// Home Functions

function plusOneForHome() {
    homeScore++;
    homeScoreEl.textContent = homeScore
}

function plusTwoForHome() {
    homeScore += 2;
    homeScoreEl.textContent = homeScore
}

function plusThreeForHome() {
    homeScore += 3;
    homeScoreEl.textContent = homeScore
}

// Guest Functions

function plusOneForGuest() {
    guestScore++;
    guestScoreEl.textContent = guestScore
}

function plusTwoForGuest() {
    guestScore += 2;
    guestScoreEl.textContent = guestScore
}

function plusThreeForGuest() {
    guestScore += 3;
    guestScoreEl.textContent = guestScore
}