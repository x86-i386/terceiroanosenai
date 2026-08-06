let timeLeft = 0;
let timerInterval = null;

const redBtn = document.getElementById('red');
const greenBtn = document.getElementById('green');
const blueBtn = document.getElementById('blue');
const timerDisplay = document.getElementById('timer');

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startTimer(minutes) {
    if (timerInterval) clearInterval(timerInterval);
    
    timeLeft = minutes * 60;
    timerDisplay.textContent = formatTime(timeLeft);
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = formatTime(timeLeft);
        
        if (timeLeft === 0) {
            clearInterval(timerInterval);
        }
    }, 1000);
}

redBtn.addEventListener('click', () => startTimer(15));
greenBtn.addEventListener('click', () => startTimer(30));
blueBtn.addEventListener('click', () => startTimer(60));
