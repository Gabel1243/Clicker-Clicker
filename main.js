/* =====================================================
   CLICKER CLICKER - GAME LOGIC (JAVASCRIPT)
   ===================================================== */

/* ===== GAME VARIABLES =====
   These variables store the current game state */

// How many total points the player has earned
let totalScore = 67;

// How many points each click is worth (starts at 1, can be upgraded)
let pointsPerClick = 1;

// How much the upgrade costs (increases each time you buy an upgrade)
let upgradeCost = 10;

/* ===== GET HTML ELEMENTS =====
   These lines grab the elements from our HTML so we can change them with JavaScript */

// Get the button that shows our total score
const totalScoreDisplay = document.getElementById('totalScore');

// Get the button that shows points per click
const pointsPerClickDisplay = document.getElementById('pointsPerClick');

// Get the upgrade button
const upgradeBtn = document.getElementById('upgradeBtn');

// Get ALL the clicker buttons (there are 7 of them)
const clickerButtons = document.querySelectorAll('.clicker');

/* ===== FUNCTION: Update Display =====
   This function updates what the player sees on screen */
function updateDisplay() {
    // Update the total score text
    totalScoreDisplay.textContent = totalScore;
    
    // Update the points per click text
    pointsPerClickDisplay.textContent = pointsPerClick;
    
    // Update the upgrade button text with the current cost
    upgradeBtn.textContent = `⬆️ Upgrade\n(Cost: ${upgradeCost} pts)`;
    
    // If player doesn't have enough points, disable the upgrade button
    // This prevents them from buying upgrades they can't afford
    if (totalScore < upgradeCost) {
        upgradeBtn.disabled = true;  // Disable button
    } else {
        upgradeBtn.disabled = false;  // Enable button
    }
}

/* ===== FUNCTION: Handle Clicker Click =====
   This runs when the player clicks one of the clickers */
function handleClickerClick(event) {
    // Add the points from this click to the total score
    totalScore = totalScore + pointsPerClick;
    
    // Get the button that was clicked
    const clickedButton = event.target;
    
    // Add animation class to show feedback
    clickedButton.classList.add('clicked');
    
    // Remove the animation after it finishes (300ms is how long the animation lasts)
    setTimeout(() => {
        clickedButton.classList.remove('clicked');
    }, 300);
    
    // Update what the player sees on screen
    updateDisplay();
}

/* ===== FUNCTION: Handle Upgrade =====
   This runs when the player clicks the upgrade button */
function handleUpgrade() {
    // Make sure the player has enough points
    if (totalScore >= upgradeCost) {
        // Take away the upgrade cost from their score
        totalScore = totalScore - upgradeCost;
        
        // Increase how many points each click is worth
        pointsPerClick = pointsPerClick + 1;
        
        // Make the upgrade more expensive for next time
        // (so it gets harder to upgrade as you progress)
        upgradeCost = upgradeCost * 1.15;
        upgradeCost = Math.round(upgradeCost); // Round to nearest whole number        
        // Update what the player sees on screen
        updateDisplay();
    }
}

/* ===== SET UP CLICK LISTENERS =====
   This tells the game what to do when buttons are clicked */

// Loop through each clicker button and add a click listener
clickerButtons.forEach((button) => {
    // When someone clicks this button, run handleClickerClick
    button.addEventListener('click', handleClickerClick);
});

// When someone clicks the upgrade button, run handleUpgrade
upgradeBtn.addEventListener('click', handleUpgrade);

/* ===== INITIALIZE THE GAME =====
   The first thing we do is update the display so it shows the starting values */
updateDisplay();

/* ===== GAME SUMMARY =====
   How the game works:
   1. Player clicks the colorful "Click Me!" buttons
   2. Each click adds pointsPerClick to their totalScore
   3. Player can spend points on upgrades to earn more points per click
   4. Each upgrade costs more than the last one
   5. The goal is to keep clicking and upgrading forever!
*/
