"use strict";

let secretNum = Math.trunc(Math.random() * 100) + 1;

let score = 10;

let highScore = 0;

let displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

document.querySelector(".check").addEventListener("click", function () {
  let guess = Number(document.querySelector(".guess").value);

  //when there is no input
  if (!guess) {
    displayMessage("⛔ No Number");
  }

  //when player wins
  else if (guess === secretNum) {
    
    document.querySelector("body").style.backgroundColor = "#4dce25ff";
    document.querySelector(".hiddennumber").style.width = "160px";
    document.querySelector(".hiddennumber").textContent = secretNum;

    if (score > highScore) {
      highScore = score;
      document.querySelector(".highscore").textContent = highScore;
    }
  }

  //when guess is wrong
  else if (guess !== secretNum) {
    if (score > 1) {
      
      displayMessage(guess > secretNum ? "📈 To High" : "📉 To Low");
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      //   document.querySelector(".message").textContent = "💥 You Lost The Game";
      displayMessage("💥 You Lost The Game");
      document.querySelector(".score").textContent = 0;
    }
  }
});

document.querySelector(".again").addEventListener("click", function () {
  score = 10;
  secretNum = Math.trunc(Math.random() * 100) + 1;

  displayMessage("Start guessing...");
  document.querySelector(".score").textContent = score;
  document.querySelector(".hiddennumber").textContent = "?";
  document.querySelector(".guess").value = "";
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".hiddennumber").style.width = "100px";
});
