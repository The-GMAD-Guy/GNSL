// PLAYER DICE BALANCES

function getDice(player) {
    return Number(localStorage.getItem(player + "Dice")) || 0;
}

function setDice(player, amount) {
    localStorage.setItem(player + "Dice", amount);
}

// EQUIPPED ITEMS

function getItems(player) {
    return JSON.parse(localStorage.getItem(player + "Items")) || [];
}

function saveItems(player, items) {
    localStorage.setItem(player + "Items", JSON.stringify(items));
}

// EQUIP AN ITEM

function equipItem(itemName, price) {
    const choice = prompt(
        "Who should receive " + itemName + "?\n\n1 = PLAYER 1\n2 = PLAYER 2"
    );

    let player;

    if (choice === "1") {
        player = "player1";
    } else if (choice === "2") {
        player = "player2";
    } else {
        alert("Invalid choice!");
        return;
    }

    const currentDice = getDice(player);

    if (currentDice < price) {
        alert(
            "Not enough dice!\n\n" +
            "You need " + price + " dice 🎲.\n" +
            "You currently have " + currentDice + "."
        );
        return;
    }

    const confirmation = confirm(
        "Equip " + itemName + " to " +
        player.toUpperCase() + " for " + price + " dice?"
    );

    if (!confirmation) {
        return;
    }

    // Deduct dice
    setDice(player, currentDice - price);

    // Add item to equipped items
    const items = getItems(player);
    items.push(itemName);
    saveItems(player, items);

    alert(itemName + " equipped to " + player.toUpperCase() + "!");

    updatePage();
}

// UPDATE THE PAGE

function updatePage() {
    // Update dice counters
    const player1Dice = document.getElementById("player1Dice");
    const player2Dice = document.getElementById("player2Dice");

    if (player1Dice) {
        player1Dice.textContent = getDice("player1");
    }

    if (player2Dice) {
        player2Dice.textContent = getDice("player2");
    }

    // Update equipped items
    const player1Items = document.getElementById("player1Items");
    const player2Items = document.getElementById("player2Items");

    if (player1Items) {
        displayItems(player1Items, getItems("player1"));
    }

    if (player2Items) {
        displayItems(player2Items, getItems("player2"));
    }
}

// DISPLAY EQUIPPED ITEMS

function displayItems(container, items) {
    container.innerHTML = "";

    if (items.length === 0) {
        return;
    }

    items.forEach(function(item) {
        const itemElement = document.createElement("div");

        itemElement.className = "equipped-item";
        itemElement.textContent = item;

        container.appendChild(itemElement);
    });
}

// RUN WHEN PAGE LOADS

document.addEventListener("DOMContentLoaded", updatePage);
// CLEAR ALL PLAYER DATA

function clearAllPlayerData() {

    if (!confirm("Are you sure you want to delete player data?")) {
        return;
    }

    if (!confirm("Are you really, really sure?")) {
        return;
    }

    if (!confirm("REAAAAALLLLYYY SUREEE????")) {
        return;
    }

    localStorage.removeItem("player1Dice");
    localStorage.removeItem("player2Dice");
    localStorage.removeItem("player1Items");
    localStorage.removeItem("player2Items");

    alert("ALL PLAYER DATA HAS BEEN DELETED!");

    updatePage();
}