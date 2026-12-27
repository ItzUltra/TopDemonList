const allLevels = [
    ...(window.top10levels || []),
    ...(window.top20levels || []),
     ...(window.top30levels || []),
     ...(window.top40levels || [])
        
];

const allPlayers = [
    ...(window.usa1Players || []),
    ...(window.usa2Players || []),
    ...(window.germanplayers || []),
    ...(window.russianplayers || []),
    ...(window.polishplayers || []),
    ...(window.frenchplayers || []),
    ...(window.spanishplayers || []),
    ...(window.ukrainplayers || []),
      ...(window.finishplayers || []),
      ...(window.ukplayers || []),
      ...(window.oceaniaplayers || []),
    ...(window.mexicanplayers || []),
    ...(window.euplayers || []),
      ...(window.asianplayers || []),
     ...(window.namericaplayers || []),
     ...(window.canadanplayers || []),
     ...(window.koreanplayers || [])
    
];


const levelList = document.getElementById("levelList");
const popup = document.getElementById("popup");
const popupBody = document.getElementById("popupBody");

const demonlistBtn = document.getElementById("demonlistBtn");
const leaderboardBtn = document.getElementById("leaderboardBtn");
const infoBtn = document.getElementById("infoBtn");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function openPopup(content) {
    popupBody.innerHTML = content;
    popup.classList.add("show");
}

function closePopup() {
    popup.classList.remove("show");
    popupBody.innerHTML = "";
}

document.getElementById("closePopup").addEventListener("click", closePopup);

popup.addEventListener("click", event => {
    if (event.target === popup) closePopup();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePopup();
});

function setActiveButton(button) {
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

// DEMONLIST

function renderLevels() {
    levelList.innerHTML = "";

    if (allLevels.length === 0) {
        levelList.innerHTML =
            '<p class="empty-message">No levels added yet.</p>';
        return;
    }

    allLevels.forEach((level, index) => {
        const position = index + 1;

        const card = document.createElement("div");
        card.className = "level-card";

        const image = level.image
            ? `<img src="${escapeHTML(level.image)}" alt="${escapeHTML(level.name)}">`
            : `<div class="level-card-image"></div>`;

        card.innerHTML = `
            ${image}
            <div class="level-info">
                <h2>${position}. ${escapeHTML(level.name)}</h2>
                <p>by ${escapeHTML(level.creators)}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            showLevelProfile(level, position);
        });

        levelList.appendChild(card);
    });
}

function showLevelProfile(level, position) {
    const rows = [
        ["Name", level.name],
        ["Creators", level.creators],
          ["ImageCreator", level.imageCreator],
        ["Position", position],
        ["Points", level.points],
         ["Verifier", level.verifier],
        ["ID", level.id],
        ["Length", level.length],
        ["Objects", level.objects],
        ["Song", level.song],
        ["Minimum FPS", level.minimumFPS],
        ["Verification", level.verification],
        ["Showcase", level.showcase],
        ["Minimum Acceptance", level.minimumAcceptance]
    ];

    let tableRows = rows.map(([label, value]) => {
        let displayValue = escapeHTML(value);

        if (
            (label === "Verification" || label === "Showcase") &&
            value
        ) {
            displayValue = `<a href="${escapeHTML(value)}" target="_blank" rel="noopener noreferrer">Watch video</a>`;
        }

        return `
            <tr>
                <td>${label}</td>
                <td>${displayValue || "—"}</td>
            </tr>
        `;
    }).join("");

  let completions = "";

    if (level.completions && level.completions.length > 0) {
        completions = `
            <h3 style="margin:25px 0 12px;">Completions</h3>
            <table class="data-table">
                <tr>
                    <td>Player</td>
                    <td>Completion</td>
                    <td>Attempts</td>
                    <td>Video</td>
                </tr>
                ${level.completions.map(record => `
                    <tr>
                        <td>${escapeHTML(record.player)}</td>
                        <td>${escapeHTML(record.completion)}</td>
                        <td>${escapeHTML(record.attempts)}</td>
                        <td>
                            ${record.video
                                ? `<a href="${escapeHTML(record.video)}" target="_blank" rel="noopener noreferrer">Watch video</a>`
                                : "—"
                            }
                        </td>
                    </tr>
                `).join("")}
            </table>
        `;
    }

    const image = level.image
        ? `<img class="level-popup-image" src="${escapeHTML(level.image)}" alt="${escapeHTML(level.name)}">`
        : "";
    const imageCredit = level.imageCreator
    ? `<p class="image-credit">Image by ${escapeHTML(level.imageCreator)}</p>`
    : "";

    openPopup(`
        ${image}
        <h2 class="popup-title">${escapeHTML(level.name)}</h2>
         <p class="popup-creators">by ${escapeHTML(level.creators)}</p>
        <table class="data-table">
            ${tableRows}
        </table>
        ${completions}
    `);
}

// LEADERBOARD

function getSortedPlayers() {
    return [...allPlayers].sort((a, b) => {
        return Number(b.points || 0) - Number(a.points || 0);
    });
}

function renderLeaderboard(searchText = "") {
    const sortedPlayers = getSortedPlayers();

    const filteredPlayers = sortedPlayers.filter(player =>
        player.name.toLowerCase().includes(searchText.toLowerCase())
    );

    openPopup(`
        <h2 class="popup-title">Leaderboard</h2>

        <div class="leaderboard">
            <div>
                <input
                    type="text"
                    id="playerSearch"
                    class="player-search"
                    placeholder="Search for a player..."
                    value="${escapeHTML(searchText)}"
                >

                <div class="player-list" id="playerList">
                    ${
                        filteredPlayers.length
                        ? filteredPlayers.map(player => {
                            const rank = sortedPlayers.indexOf(player) + 1;

                            return `
                                <div
                                    class="player-item"
                                    data-player="${escapeHTML(player.name)}"
                                >
                                    #${rank} ${escapeHTML(player.name)}
                                    <span style="float:right;color:#aaa;">
                                        ${escapeHTML(player.points)} pts
                                    </span>
                                </div>
                            `;
                        }).join("")
                        : '<p class="empty-message">No players found.</p>'
                    }
                </div>
            </div>

            <div class="player-profile" id="playerProfile">
                <p class="empty-message">
                    Select a player to view their profile.
                </p>
            </div>
        </div>
    `);

   const searchInput = document.getElementById("playerSearch");

searchInput.addEventListener("input", event => {
    renderLeaderboard(event.target.value);

    const newInput = document.getElementById("playerSearch");
    newInput.focus();
    newInput.setSelectionRange(newInput.value.length, newInput.value.length);
});

    document.querySelectorAll(".player-item").forEach(item => {
        item.addEventListener("click", () => {
            const player = sortedPlayers.find(
                p => p.name === item.dataset.player
            );

            if (!player) return;

            document.querySelectorAll(".player-item").forEach(element => {
                element.classList.remove("selected");
            });

            item.classList.add("selected");
            showPlayerProfile(player, sortedPlayers.indexOf(player) + 1);
        });
    });
}

function showPlayerProfile(player, rank) {
    const profile = document.getElementById("playerProfile");

    if (!profile) return;

    const formatList = list => {
        return list && list.length
            ? list.map(escapeHTML).join(", ")
            : "—";
    };

    profile.innerHTML = `
        <h2>${escapeHTML(player.name)}</h2>

        <p><strong>Rank:</strong> #${rank}</p>
        <p><strong>Points:</strong> ${escapeHTML(player.points)}</p>
        <p><strong>Hardest Level:</strong> ${escapeHTML(player.hardest)}</p>
        <p><strong>Main List:</strong> ${formatList(player.mainList)}</p>
        <p><strong>Extended List:</strong> ${formatList(player.extendedList)}</p>
        <p><strong>Verified Levels:</strong> ${formatList(player.verifiedLevels)}</p>
        <p><strong>Progress:</strong> ${formatList(player.progress)}</p>
        <p><strong>Country:</strong> ${escapeHTML(player.country)}</p>
    `;
}

// INFO

const infoSections = [
    {
        title: "Submission",
        text: "You don't have to submit your records here, if you submited your record on pointercrate,Global demon list or Unrated demon list it will be added here too"
    },
    {
        title: "Level Acceptance",
        text: "We are adding the top 50 hardest verified levels.,  The decoration quality have to be as good as a previously rated level, for example: Aquamarines's deco is as good as nine circles' so it will be accepted."
    },
    {
        title: "Records",
        text: "We only accept records that are done without any hacks, You need click sounds and showing the last attempt before verification unlees it is done in the first attempt, We accept runs not from 0 too if they are more than the minimum percentage"
    },
    {
        title: "Ranking System",
        text: "Levels are ranked by diffiuculty, Players are ranked by points"
    },
    {
        title: "Others",
        text: "Showcases by: Icedcave,Nexus,Neiro,Zof,Exiled Shade"
    }
];

function renderInfo() {
    openPopup(`
        <h2 class="popup-title">Information</h2>

        ${infoSections.map(section => `
            <div class="info-section">
                <h2>• ${escapeHTML(section.title)}</h2>
                <p>${escapeHTML(section.text)}</p>
            </div>
        `).join("")}
    `);
}

// NAVIGATION

demonlistBtn.addEventListener("click", () => {
    closePopup();
    levelList.style.display = "flex";
    setActiveButton(demonlistBtn);
});

leaderboardBtn.addEventListener("click", () => {
    levelList.style.display = "none";
    setActiveButton(leaderboardBtn);
    renderLeaderboard();
});

infoBtn.addEventListener("click", () => {
    levelList.style.display = "none";
    setActiveButton(infoBtn);
    renderInfo();
});

// INITIALIZATION

renderLevels();
