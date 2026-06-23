let secretNumber = Math.floor(Math.random() * 100) + 1;
let score = 10;
const guessInput = document.getElementById('guessInput');
const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');
const message = document.getElementById('message');
const scoreText = document.getElementById('score');
function checkGuess(){
    let guess = Number(guessInput.value);
    if (!guess){
        message.textContent = 'Please enter a valid number!';
        return;
    
    }
    if (guess === secretNumber){
        message.textContent = 'Correct! You win!';
        document.body.style.backgroundColor = 'linear-gradient(135deg, #a8ff78, #78ffd6)';
    }
    else if (guess > secretNumber){
        message.textContent = 'Too high!';
        score--;
    }
    else {
        message.textContent = 'Too low!';
        score--;
    }
    scoreText.textContent = `Score: ${score}`;
    if (score==0){
        message.textContent = 'Game over! number was ' + secretNumber;
    }
}
function resetGame(){
    secretNumber = Math.floor(Math.random() * 100) + 1;
    score = 10;
    message.textContent = 'Start guessing...';
    scoreText.textContent = `Score: 10`;
    guessInput.value = '';
    document.body.style.backgroundColor = 'linear-gradient(135deg, #74ebd5, #9face6)';
}
checkBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', resetGame);

