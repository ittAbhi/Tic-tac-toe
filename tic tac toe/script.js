let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");

console.log("Welcome to Tic Tac Toe");
let music = new Audio("music.mp3");
let turnSound = new Audio("ting.mp3");
let gameOverSound = new Audio("gameover.mp3");

let turn = "X"; // Start with player X

// Function to change the turn
const changeTurn = () => {
    turn = (turn === "X") ? "O" : "X"; // Switch turns between X and O
    document.querySelector(".info").innerText = "Turn for " + turn; // Update the turn display
}

// Function to check for a win
const checkWin = () => {
    let boxtexts = document.querySelectorAll('.box');
    let wins = [
        [0, 1, 2], // Row 1
        [3, 4, 5], // Row 2
        [6, 7, 8], // Row 3
        [0, 3, 6], // Column 1
        [1, 4, 7], // Column 2
        [2, 5, 8], // Column 3
        [0, 4, 8], // Diagonal from top left to bottom right
        [2, 4, 6]  // Diagonal from top right to bottom left
    ];

    // Check each winning condition
    wins.forEach(e => {
        if (
            boxtexts[e[0]].innerText === boxtexts[e[1]].innerText && 
            boxtexts[e[1]].innerText === boxtexts[e[2]].innerText && 
            boxtexts[e[0]].innerText !== ""
        ) {
            // Winner logic
            let winner = boxtexts[e[0]].innerText; // Get the winner (X or O)
            console.log("Winner:", winner); // Print winner to console
            
            // Show the winning image first
            let gif = document.querySelector('.imgbox img');
            gif.style.display = "block"; // Make the GIF visible
            
            // Play sound and disable further clicks
            gameOverSound.play();
            boxes.forEach(box => box.removeEventListener('click', handleClick)); // Disable further clicks
            
            // Display the winner message after a short delay
            setTimeout(() => {
                alert(winner + " Wins! 🎉"); // Show alert with the winner
                document.querySelector('.info').innerText = winner + " Wins! 🎉"; // Update the info display
            }, 2000); // Delay for 2 seconds before showing the alert
        }
    });
}

// Function to handle click on boxes
const handleClick = (e) => {
    let boxtext = e.target;
    if (boxtext.innerText === '') {
        boxtext.innerText = turn; // Set the current player's symbol
        turnSound.play();
        checkWin(); // Check for win after every move
        changeTurn(); // Change turn only if there's no winner
    }
}

// Adding event listeners to each box
boxes.forEach(element => {
    element.addEventListener('click', handleClick);
});

// Reset button logic
resetBtn.addEventListener('click', () => {
    boxes.forEach(element => {
        element.innerText = ""; // Clear all boxes
    });
    turn = "X"; // Reset turn to X
    document.querySelector(".info").innerText = "Turn for " + turn; // Reset info message
    music.play();

    let gif = document.querySelector('.imgbox img');
    gif.style.display = "none"; // Hide the GIF again on reset

    boxes.forEach(element => {
        element.addEventListener('click', handleClick); // Re-enable clicks
    });
});

// Initial turn display
document.querySelector(".info").innerText = "Turn for " + turn; // Display initial turn
