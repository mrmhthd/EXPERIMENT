// =====================================
// GET PAGE ELEMENTS
// =====================================

const lockedScreen = document.getElementById("lockedScreen");
const gameScreen = document.getElementById("gameScreen");
const scoutScreen = document.getElementById("scoutScreen");

const chest = document.getElementById("chest");
const chibiMariem = document.getElementById("chibiMariem");
const startScout = document.getElementById("startScout");

const backpack = document.getElementById("backpack");
const scoutObjects = document.getElementById("scoutObjects");
const map = document.getElementById("map");
const crumpledPaper = document.getElementById("crumpledPaper");

const objectWindow = document.getElementById("objectWindow");
const openedObject = document.getElementById("openedObject");
const openedPaperContainer = document.getElementById("openedPaperContainer");
const closeObject = document.getElementById("closeObject");

const inventory = document.getElementById("inventory");
const inventoryMap = document.getElementById("inventoryMap");
const inventoryPaper = document.getElementById("inventoryPaper");
const paperSlot = document.getElementById("paperSlot");

const navigation = document.getElementById("navigation");
const leftButton = document.getElementById("leftButton");
const rightButton = document.getElementById("rightButton");

const doorArrow = document.getElementById("doorArrow");
const doorScene = document.getElementById("doorScene");

const campScene = document.getElementById("campScene");
const campObjects = document.getElementById("campObjects");

const mimiQuestion = document.getElementById("mimiQuestion");
const mimiBubble = document.getElementById("mimiBubble");

const messageAnswer = document.getElementById("messageAnswer");
const checkAnswer = document.getElementById("checkAnswer");
const answerFeedback = document.getElementById("answerFeedback");

const mimiExplanation = document.getElementById("mimiExplanation");
const explanationBubble = document.getElementById("explanationBubble");
const explanationNext = document.getElementById("explanationNext");

const inspectCause = document.getElementById("inspectCause");
const doorRope = document.getElementById("doorRope");

const doorPuzzle = document.getElementById("doorPuzzle");
const doorAnswer = document.getElementById("doorAnswer");
const submitDoorAnswer = document.getElementById("submitDoorAnswer");

const finalScene = document.getElementById("finalScene");
const countdownDisplay = document.getElementById("countdown");


// =====================================
// COUNTDOWN DATE
// =====================================

// December 24, 2026 at midnight.
// JavaScript months start at 0, so December = 11.
//
// CHANGE THIS DATE IF YOU WANT A DIFFERENT
// UNLOCK DATE AND TIME.

const unlockTime = new Date(2026, 11, 24, 20, 50, 0).getTime();


// =====================================
// INITIAL SCREEN SETTINGS
// =====================================

lockedScreen.style.display = "block";
gameScreen.style.display = "none";
scoutScreen.style.display = "none";
finalScene.style.display = "none";

inventory.style.display = "none";
navigation.style.display = "none";
doorArrow.style.display = "none";

campScene.style.display = "block";
doorScene.style.display = "none";


// =====================================
// COUNTDOWN FUNCTION
// =====================================

function updateCountdown() {

    const now = Date.now();
    const difference = unlockTime - now;

    if (difference <= 0) {

        lockedScreen.style.display = "none";
        gameScreen.style.display = "block";

        return;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countdownDisplay.textContent =
        String(days).padStart(3, "0") + " DAYS · " +
        String(hours).padStart(2, "0") + " HOURS · " +
        String(minutes).padStart(2, "0") + " MINUTES · " +
        String(seconds).padStart(2, "0") + " SECONDS";
}

updateCountdown();

setInterval(updateCountdown, 1000);


// =====================================
// CHEST INTERACTION
// =====================================

chest.addEventListener("click", function() {

    chibiMariem.style.display = "block";

    setTimeout(function() {

        alert("this is mimi! she'll be helping you when needed");

        startScout.style.display = "block";

    }, 1000);

});


// =====================================
// TRANSITION TO SCOUT LEVEL
// =====================================

startScout.addEventListener("click", function() {

    gameScreen.style.display = "none";
    scoutScreen.style.display = "block";

    campScene.style.display = "block";
    doorScene.style.display = "none";

    inventory.style.display = "none";
    navigation.style.display = "none";
    doorArrow.style.display = "none";

});


// =====================================
// GAME VARIABLES
// =====================================

let openedPaper = false;

let mapCollected = false;
let paperCollected = false;

let messageSolved = false;

let explanationStep = 1;
let explanationShown = false;

let explanationMode = "game";
let doorExplanationShown = false;

let scenePosition = 0;


// =====================================
// CLICK BACKPACK
// =====================================

backpack.addEventListener("click", function() {

    scoutObjects.style.display = "flex";

});


// =====================================
// OPEN MAP
// =====================================

function openMap() {

    openedPaper = false;

    openedPaperContainer.style.display = "none";
    openedObject.style.display = "block";

    openedObject.src = "images/level 1/mapopened.png";

    mimiQuestion.style.display = "none";

    objectWindow.classList.remove("paper-mode");

    closeObject.textContent = "✕";

    objectWindow.style.display = "flex";

}

map.addEventListener("click", openMap);


// =====================================
// OPEN PAPER
// =====================================

function openPaper() {

    openedPaper = true;

    openedObject.style.display = "none";
    openedPaperContainer.style.display = "flex";

    objectWindow.classList.add("paper-mode");

    if (messageSolved === false) {

        mimiQuestion.style.display = "block";

        mimiBubble.textContent = "OMG, A NOTE?! What does it say?";

        messageAnswer.value = "";
        answerFeedback.textContent = "";

        checkAnswer.style.display = "inline-block";
        closeObject.textContent = "✕";

    } else {

        mimiQuestion.style.display = "none";
        closeObject.textContent = "✕";

    }

    objectWindow.style.display = "flex";

}

crumpledPaper.addEventListener("click", openPaper);


// =====================================
// CHECK MORSE CODE ANSWER
// =====================================

function checkMorseAnswer() {

    const answer = messageAnswer.value
        .toLowerCase()
        .replace(/[^a-z]/g, "");

    const correctAnswer = "keepapenandpaperbyyoursideyoullneedthem";

    if (answer === correctAnswer) {

        messageSolved = true;

        answerFeedback.textContent =
            "YESSS!! You got it! I knew you could do it!";

        answerFeedback.style.color = "green";

        mimiBubble.textContent =
            "AMAZING, SCOUT! Keep a pen and paper nearby. We'll need them!";

        checkAnswer.style.display = "none";
        closeObject.textContent = "CONTINUE";

    } else {

        answerFeedback.textContent =
            "Not quite! Try again, Scout!";

        answerFeedback.style.color = "darkred";

        messageAnswer.value = "";
        messageAnswer.focus();

    }

}

checkAnswer.addEventListener("click", checkMorseAnswer);

messageAnswer.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkMorseAnswer();
    }

});


// =====================================
// CLOSE OBJECT AND COLLECT IT
// =====================================

closeObject.addEventListener("click", function() {

    if (openedPaper === true && messageSolved === false) {

        answerFeedback.textContent =
            "Wait! We haven't solved the message yet!";

        answerFeedback.style.color = "darkred";

        return;
    }

    const wasPaper = openedPaper;

    objectWindow.style.display = "none";
    mimiQuestion.style.display = "none";

    objectWindow.classList.remove("paper-mode");

    // COLLECT PAPER

    if (openedPaper === true) {

        if (paperCollected === false) {

            inventoryPaper.src = "images/level 1/crumbledpaper.png";
            inventoryPaper.style.display = "block";

            paperSlot.style.display = "flex";
            crumpledPaper.style.display = "none";

            paperCollected = true;

        }

        openedPaper = false;

    }

    // COLLECT MAP

    else {

        if (mapCollected === false) {

            inventoryMap.src = "images/level 1/mapsclosed.png";
            inventoryMap.style.display = "block";

            map.style.display = "none";

            mapCollected = true;

        }

    }

    if (mapCollected || paperCollected) {
        inventory.style.display = "flex";
    }

    if (mapCollected) {
        navigation.style.display = "flex";
    }

    closeObject.textContent = "✕";

    if (wasPaper && messageSolved && explanationShown === false) {

        explanationShown = true;

        showMimiExplanation();

    }

});


// =====================================
// REOPEN MAP FROM INVENTORY
// =====================================

inventoryMap.addEventListener("click", openMap);


// =====================================
// REOPEN PAPER FROM INVENTORY
// =====================================

inventoryPaper.addEventListener("click", openPaper);


// =====================================
// CAMPSITE NAVIGATION
// =====================================

function getMaxMovement() {

    return window.innerWidth * 0.2;

}

function updateScene() {

    const maxMovement = getMaxMovement();
    const percentage = (scenePosition / maxMovement) * 100;

    campScene.style.backgroundPosition = percentage + "% center";

    campObjects.style.transform =
        "translateX(-" + scenePosition + "px)";

}


// MOVE LEFT

leftButton.addEventListener("click", function() {

    if (mimiExplanation.style.display === "flex") {
        return;
    }

    scenePosition -= 50;

    if (scenePosition < 0) {
        scenePosition = 0;
    }

    updateScene();

});


// MOVE RIGHT

rightButton.addEventListener("click", function() {

    if (mimiExplanation.style.display === "flex") {
        return;
    }

    scenePosition += 50;

    const maxMovement = getMaxMovement();

    if (scenePosition > maxMovement) {
        scenePosition = maxMovement;
    }

    updateScene();

});


// =====================================
// MIMI EXPLAINS THE GAME
// =====================================

function showMimiExplanation() {

    explanationStep = 1;
    explanationMode = "game";

    inventory.style.display = "none";
    mimiExplanation.style.display = "flex";

    explanationBubble.textContent =
        "I bet you're confused... let me explain!";

    explanationNext.textContent = "NEXT";

}


// =====================================
// MIMI EXPLAINS THE LOCKED DOOR
// =====================================

function showDoorExplanation() {

    explanationMode = "door";

    mimiExplanation.style.display = "flex";

    explanationBubble.textContent =
        "I know it doesn't look like it, but that door is LOCKED. Click on it to see!";

    explanationNext.textContent = "GOT IT!";

}


// =====================================
// MIMI'S EXPLANATION BUTTON
// =====================================

explanationNext.addEventListener("click", function() {

    if (explanationMode === "game" && explanationStep === 1) {

        explanationBubble.textContent =
            "When you pass this level, you'll get a hint about the location. Once you get it, send it to the real me.";

        explanationNext.textContent = "LET'S GO!";

        explanationStep = 2;

    }

    else if (explanationMode === "game" && explanationStep === 2) {

        mimiExplanation.style.display = "none";

        if (mapCollected || paperCollected) {
            inventory.style.display = "flex";
        }

        doorArrow.style.display = "block";

        explanationStep = 1;

    }

    else if (explanationMode === "door") {

        mimiExplanation.style.display = "none";

    }

});


// =====================================
// DOOR ARROW: GO TO DOOR SCENE
// =====================================

doorArrow.addEventListener("click", function() {

    campScene.style.display = "none";
    doorScene.style.display = "block";

    navigation.style.display = "none";
    inventory.style.display = "none";
    doorArrow.style.display = "none";

    if (doorExplanationShown === false) {

        doorExplanationShown = true;

        showDoorExplanation();

    }

});


// =====================================
// CLICK THE LOCKED DOOR
// =====================================

doorScene.addEventListener("click", function() {

    if (mimiExplanation.style.display === "flex") {
        return;
    }

    if (inspectCause.style.display === "block") {
        return;
    }

    if (doorPuzzle.style.display === "flex") {
        return;
    }

    alert("The door is locked!");

    inspectCause.style.display = "block";

});


// =====================================
// INSPECT THE CAUSE
// =====================================

inspectCause.addEventListener("click", function(event) {

    event.stopPropagation();

    doorRope.style.display = "block";
    inspectCause.style.display = "none";

    doorPuzzle.style.display = "flex";

});


// =====================================
// CHECK THE DOOR PUZZLE ANSWER
// =====================================

function checkDoorAnswer() {

    const answer = doorAnswer.value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[’‘]/g, "'")
        .replace(/\s+/g, " ")
        .trim();

    const correctAnswer = "j'en ferai ma fierte";

    if (answer === correctAnswer) {

        // CHANGE ROPE IMAGE

        doorRope.src = "images/level 1/ropeundone.png";

        // HIDE PUZZLE

        doorPuzzle.style.display = "none";
        inspectCause.style.display = "none";

        // SHOW FINAL SCENE

        setTimeout(function() {

            scoutScreen.style.display = "none";
            gameScreen.style.display = "none";

            finalScene.style.display = "flex";

        }, 1200);

    } else {

        alert("Not quite! Try again, Scout!");

        doorAnswer.value = "";
        doorAnswer.focus();

    }

}


// =====================================
// SUBMIT DOOR PUZZLE ANSWER
// =====================================

submitDoorAnswer.addEventListener("click", function(event) {

    event.stopPropagation();

    checkDoorAnswer();

});


// ALLOW ENTER TO SUBMIT

doorAnswer.addEventListener("keydown", function(event) {

    event.stopPropagation();

    if (event.key === "Enter") {
        checkDoorAnswer();
    }

});