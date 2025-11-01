/* Pseudo-code:

for home 

+1 points when +1 button is clicked 
+2 points when +2 button is clicked 
+3 points when +3 button is clicked 

for guest 

+1 points when +1 button is clicked 
+2 points when +2 button is clicked 
+3 points when +3 button is clicked 


New game:
resets the values of home and guest back to 0 after being clicked 
 */

let homeEl = document.getElementById("home-score")
let guestEl = document.getElementById("guest-score")

let homeScore = 0
let guestScore = 0


function homePlus1() {
    homeScore += 1
    homeEl.textContent = homeScore
}
function homePlus2() {
    homeScore += 2
    homeEl.textContent = homeScore
}
function homePlus3() {
    homeScore += 3
    homeEl.textContent = homeScore
}


function guestPlus1() {
    guestScore += 1
    guestEl.textContent = guestScore
}

function guestPlus2() {
    guestScore += 2
    guestEl.textContent = guestScore
}

function guestPlus3() {
    guestScore += 3
    guestEl.textContent = guestScore
}

function newGame () {
    homeScore = 0
    guestScore = 0
    homeEl.textContent = "0"
    guestEl.textContent = "0"
}

