console.log("JS is connected");

let secret_number = Math.floor(Math.random() * 10) + 1
const message = document.getElementById("message")
const buttons = document.querySelectorAll(".number-btn")
const restartBtn = document.getElementById("restartBtn")


function restart_game () {
    secret_number = Math.floor(Math.random() * 10) + 1;
    message.innerText = "Click a number to guess";
    message.classList.remove("win", "lose");
    message.classList.add("neutral");
    console.log("New secret:", secret_number);
}



function guess (x) {
    message.classList.remove("win", "lose", "neutral");

    if (x === secret_number) {
        message.innerText = "Correct!";
        message.classList.add("win");
    }   else if (x > secret_number){
        message.innerText = "Too high!";
        message.classList.add("lose");
    }   else {
        message.innerText = "Too low!";
        message.classList.add("lose");
    }

}

for (const btn of buttons){
    btn.addEventListener("click", function () {
        const number = Number(btn.innerText);
        guess(number);
    });
}
restartBtn.addEventListener("click", restart_game);

console.log(secret_number)
console.log(buttons)





