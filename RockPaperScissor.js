// scores decalered outside of the scope of every function so that it can retain its previous value
let scores = JSON.parse(localStorage.getItem('scoreMemory')) || {
    win : 0 , lose : 0 , tie : 0
    // default operator: if scoreMemory is NULL then it run this part of the code
  };
  
// Let computer pick its move.....
function pickComputerMove(guess){
  let computerMove = '';
  const randNum = Math.random();
  if (randNum < 1/3) {
    computerMove = 'Rock';          
  } else if(randNum>=1/3 && randNum < 2/3){
    computerMove = 'Paper';
  } else{
    computerMove = 'Scissor';
  }
  console.log(guess);
  console.log(computerMove);
  // Now decide the result
  let gameResult = result(computerMove,guess);
  console.log(gameResult);
  scoreboard(gameResult,guess,computerMove);
}
function result(computerMove,guess){
  /* Rock beats scissor
      Paper beats Rock
      Scissor beats Paper
  */
  if (computerMove == guess) {
    return 'Tie..';
  }// When player can Win.....
    else if(
    (guess == 'Rock' && computerMove == 'Scissor') || 
    (guess == 'Paper' && computerMove == 'Rock') ||
    (guess == 'Scissor' && computerMove == 'Paper') ) 
    {
    return 'You Win.';
  }else{
    return 'You lose.';
  }
}  
function scoreboard(gameResult,guess,computerMove){
  // Lets have some track of scores
  //let winScore = 0; let loseScore = 0; let tieScore = 0;
  if (gameResult === 'You Win.') {
    scores.win += 1;
  } else if(gameResult === 'Tie..'){
    scores.tie += 1;
  }else{
    scores.lose += 1;
  }
  localStorage.setItem('scoreMemory',JSON.stringify(scores));
  // Display the Result and Score

  // alert(`Win : ${scores.win} , Lose : ${scores.lose}, Tie : ${scores.tie}`);
  document.querySelector('.js-score-txt').innerHTML = `
  ${gameResult} <br>
  Your Move : ${guess} <br> Computer's Move : ${computerMove} <br><br>
  Scores: <br>
  Win : ${scores.win} Lose : ${scores.lose} Tie : ${scores.tie} `;  
}
function resetScore() {
  scores.win = 0;
  scores.lose = 0;
  scores.tie = 0;

  localStorage.removeItem('scoreMemory');

  document.querySelector('.js-score-txt').innerHTML = `
    Scores Reset <br>
    Win: 0 Lose: 0 Tie: 0
  `;
}
