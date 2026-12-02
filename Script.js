```javascript
/* =========================================
   DEMON LIST - MAIN SCRIPT
   =========================================
   
   This file handles the general functionality
   of the website.

   Level data will NOT be stored here.
   Each level will have its own JS file.
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const statsButton = document.getElementById("statsButton");
const infoButton = document.getElementById("infoButton");

const statsPanel = document.getElementById("statsPanel");
const infoPanel = document.getElementById("infoPanel");

const closeStats = document.getElementById("closeStats");
const closeInfo = document.getElementById("closeInfo");


/* =========================================
   OPEN STATS
========================================= */

statsButton.addEventListener("click", () => {

    statsPanel.classList.remove("hidden");

});


/* =========================================
   CLOSE STATS
========================================= */

closeStats.addEventListener("click", () => {

    statsPanel.classList.add("hidden");

});


/* =========================================
   OPEN INFO
========================================= */

infoButton.addEventListener("click", () => {

    infoPanel.classList.remove("hidden");

});


/* =========================================
   CLOSE INFO
========================================= */

closeInfo.addEventListener("click", () => {

    infoPanel.classList.add("hidden");

});


/* =========================================
   CLOSE POPUPS BY CLICKING OUTSIDE
========================================= */

statsPanel.addEventListener("click", (event) => {

    if (event.target === statsPanel) {

        statsPanel.classList.add("hidden");

    }

});


infoPanel.addEventListener("click", (event) => {

    if (event.target === infoPanel) {

        infoPanel.classList.add("hidden");

    }

});


/* =========================================
   CLOSE POPUPS WITH ESCAPE
========================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        statsPanel.classList.add("hidden");
        infoPanel.classList.add("hidden");

    }

});


/* =========================================
   LEVEL SYSTEM
========================================= */

/*
    Level data will be loaded separately.

    Example future structure:

    levels/
        level1.js
        level2.js
        level3.js
        ...

    Those files will contain the actual
    information about each Demon.

    This script will later receive the data
    from those files and generate the
    level cards automatically.
*/


/* =========================================
   DEMON LIST CONTAINER
========================================= */

const demonList = document.getElementById("demonList");


/*
    Future function:

    renderDemonList(levels)

    This will take the data from the
    separate level files and create
    the cards on the page.

    It is intentionally not implemented
    yet because the level data structure
    has not been finalized.
*/


/* =========================================
   PLAYER LEADERBOARD
========================================= */

/*
    The Player Leaderboard will also be
    handled here later.

    Player data will remain separate from
    the main script.

    The system will calculate:

        Total Points
        Completed Demons
        Player Rank

    automatically.
*/


/* =========================================
   INITIALIZATION
========================================= */

function initializeDemonList() {

    console.log("Demon List initialized.");

}


/* Start the website */

initializeDemonList();
```
