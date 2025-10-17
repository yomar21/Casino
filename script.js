document.addEventListener('DOMContentLoaded', () => {

  
  const wheel = document.querySelector('.roulette-inner');
  const spinButton = document.querySelector('.bet-button');
  const resultDisplay = document.getElementById('result-display');
  
  
  const numberElements = document.querySelectorAll('.roulette-numbers .number');
  const wheelNumbers = Array.from(numberElements).map(el => parseInt(el.textContent, 10));
  
  
  const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  
  if (!wheel || !spinButton || wheelNumbers.length === 0) {
    return;
  }

  
  let isSpinning = false;
  let totalRotation = 0;

  spinButton.addEventListener('click', () => {
    if (isSpinning) return;

    isSpinning = true;
    spinButton.disabled = true;
    resultDisplay.classList.remove('show');

   
    const winningIndex = Math.floor(Math.random() * wheelNumbers.length);
    const winningNumber = wheelNumbers[winningIndex];

    const degreesPerSlot = 360 / wheelNumbers.length;
    const angleForWinner = winningIndex * degreesPerSlot;

    const randomExtraSpins = (Math.floor(Math.random() * 6) + 5) * 360;

    totalRotation += randomExtraSpins + (360 - angleForWinner) - (totalRotation % 360);
    
    wheel.style.transform = `rotate(${totalRotation}deg)`;

  
    setTimeout(() => {
      isSpinning = false;
      spinButton.disabled = false;
      
      console.log(`El ganador es: ${winningNumber}`);

      
      resultDisplay.classList.remove('red', 'black', 'green');

      
      if (winningNumber === 0) {
        resultDisplay.classList.add('green');
      } else if (redNumbers.includes(winningNumber)) {
        resultDisplay.classList.add('red');
      } else {
        resultDisplay.classList.add('black');
      }

      
      resultDisplay.textContent = winningNumber;
      resultDisplay.classList.add('show');
      
    }, 5000);
  });
});