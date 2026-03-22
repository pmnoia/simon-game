var gamePattern = [];
var userClickedPattern = [];

var buttonColors = ["red", "blue", "green", "yellow"];

var level = 0;

function nextSequence() {
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColors[randomNumber];

    gamePattern.push(randomChosenColor); // add random color to gamePattern array

    // Make button flash
    $("#" + randomChosenColor).delay(50).fadeOut().fadeIn('slow');
    // Make sound
    playSound(randomChosenColor);
    level++;
    $("h1").html("Level " + level);

}

// Detect when Buttons are clicked and
// trigger a handler function 
$(".btn").on("click", function() {
    var userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);

    checkAnswer(userClickedPattern.length - 1); 

    animatePress(userChosenColor);
    playSound(userChosenColor);

})

// Sound method
function playSound(name) {
    var btnSound = new Audio("./sounds/" + name + ".mp3"); 
    btnSound.play();
}

// Animate method
function animatePress(currentColor) {
    var activeButton = $("#" + currentColor);
    activeButton.addClass("pressed");

    // Remove pressed class after 100 milliseconds
    setTimeout(() => {
        activeButton.removeClass("pressed");
    }, 100);
    
}

// Detect when a keyboard was pressed to start the game
$(document).on("keypress", function(event) {

    if (gamePattern.length === level) {
        nextSequence();
    }
 
});

// Check User Answer
function checkAnswer(currentLevel) {
    if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {

        if (userClickedPattern.length === gamePattern.length) {

            setTimeout(() => {
                nextSequence();
                userClickedPattern = [];
            }, 1000);
        }

    } else {
        // if the user gets the sequence wrong.
        startOver(); 
        var wrongSound = new Audio("./sounds/wrong.mp3");
        wrongSound.play();
        $("body").addClass("game-over");

        setTimeout(() => {
            $("body").removeClass("game-over");
        }, 200);

        $("h1").html("Game Over! Press Any Key to Restart")
    }
}

// Restart Game
function startOver() {
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
}
  
