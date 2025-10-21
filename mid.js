const videogames = [
    {name: "League of legends"},
    {name: "Valorant"},
    {name: "Minecraft"},
    {name: "Fortnite"}, 
    {name: "Call of Duty"}
];

const gamenames = document.getElementById("gamenames");

function showGames() {
    gamenames.innerHTML = "";
    videogames.forEach((game, index) => {
        const li = document.createElement("li");
        li.textContent = game.name;
        gamenames.appendChild(li);
    }
);
}

function addgame(gamename) {
    videogames.push({name: gamename});
    gamenames.innerHTML = "";
    showgames();
}

function deletegame(input) {
    const index = input - 1;
    const removed = videogames.splice(index, 1);
    alert(`Removed: ${removed[0].name}`);
    gamenames.innerHTML = "";
    showgames();
}

function readgame(input) {
    const index = input - 1;
    if(i >= 0) {
        const game = videogames(i);
        alert(`Game ${input}: ${game.name}`);
    }
    else {
        alert("No game found by that number.");
    }
}

function gamesSwitch() {
    const action = document.querySelector("#action").value;
    const gamename = document.querySelector("#gameInput").value;

    switch (action) {
        case "A":
            addgame(input);
        case "D":
            deletegame(input);
        case "R":
            readgame(input);
    }
}