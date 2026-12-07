/*let randomNumber= (parseInt(Math.random() *100 + 1));
const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessfield');
//guesses of the user
const guessSlot = document.querySelector('.guesses');
//last result of the user
const remaining = document.querySelector('.lastResult');
const lowOrHig = document.querySelector('.LowOrHig');
//all the guesses is done now the user will start again the game
const startover = document.querySelector('.resultparas');

//we will insert some values
const p =document.createElement('p');
//previous guesses will be stored in form of array and at the last will show the full array to user
 let preGuess =[]

 //no.of guesses the user has attempted

 let numGuess = 1
//allow to play game 
 let playGame = true;
 //availabe to play game or not if yes then 
 if(playGame){
    submit.addEventListener('click' , function(e){
        e.preventDefault()
        const guess = parseInt(userInput.value)
        console.log(guess);
        validateGuess(guess);
        //WHAT IF his/her last attempt
        if(numGuess===11){
         displayGuess(guess);//ab ye kaise bhi display karta ha thats's not my headache
         displayMessage(`Game over . Random number was ${randomNumber}`)//now we can access randomNumber because it is a global scope
         endGame()//now end game kaise end game karenge that we will look into it later
        }else{  //now we known that 11 toh nahi ha so 
         displayGuess(guess)
         //now check whether that number was correct or not
         displayGuess(guess)

        }
    });
 }


 //the user has given me a valide number no alphabet or special character
 //the number is not less than >1 || num > 100

 function validateGuess(guess){
     if(NaN(guess)){
     alert("please enter a validate number");
     }else if(guess<1){
        alert("please enter a number more than 1");
     }else if(guess >100){
        alert("please enter a number less than 100");
     }else{
        preGuess.push(guess)

     }
 }

//the guess value is correct or not a msg will be printed
function checkGuess(guess){ //now we need to actual check whether it is equal,lower or higher than random value
   if(guess===randomNumber){ //1st time mai hi guess kar liye then display message
      displayMessage(`you guessed it right`)
      endGame()
   } else if(guess < randomNumber){
      displayMessage(`Number is low`)
   }else if (guess > randomNumber){
      displayMessage(`Number is high`)
   }
}

function displayGuess(guess){
//userInput ki value updaTE karenge '' q ki ek baar submit karne ke bd kuch toh ho raha ha 
userInput.value =''
guessSlot.innerHTML +=`${guess} , `
numGuess++; 
remaining.innerHTML =`${11-numGuess}`
}

//we can seprately make another function to display or display in checkguess as well 
function displayMessage(mesg){
    //USER KI JO I/P VALUE  usko empty kar denge q ki usko next guess kar na or inner html ma guess ko add kar denge or number ko kam kar denge
lowOrHig.innerHTML =`<h2>${mesg}</h2>`
}

function endGame(){ //userInput clean ho gaya ab or value add na kar paye 
  userInput.value = ''
  userInput.setAttribute('disabled' ,'')
  p.classList.add('button')//startbutton
  p.innerHTML =`<h2 id="newGame">Start New Game</h2>`;
  startover.appendChild(p)//global scope  mai ha p 
  playGame =false;
  newGame();
}

function newGame(){
const newGame =document.querySelector('#newGame')
newGameButton.addEventListener('click' ,function(e){
   randomNumber =parseInt(Maths.random()*100+1);   
   preGuess=[]
   numGuess =1
   guessSlot.innerHTML =''
   remaining.innerHTML =`${11-numGuess}`
   userInput.removeAttribute('disabled')
   startover.removeChild(p); 
playGame =true;
})}*/

let randomNumber = parseInt(Math.random() * 100 + 1);
const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessfield');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHig = document.querySelector('.LowOrHig');
const startover = document.querySelector('.resultparas');

const p = document.createElement('p');
let preGuess = [];
let numGuess = 1;
let playGame = true;

submit.addEventListener('click', function (e) {
  e.preventDefault();
  if (!playGame) return;

  const guess = parseInt(userInput.value, 10);
  if (!validateGuess(guess)) return;

  preGuess.push(guess);

  if (numGuess === 10) {
    displayGuess(guess);
    displayMessage(`Game over. Random number was ${randomNumber}`);
    endGame();
  } else {
    displayGuess(guess);
    checkGuess(guess);
  }
});

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert('Please enter a valid number');
    return false;
  } else if (guess < 1) {
    alert('Please enter a number greater than or equal to 1');
    return false;
  } else if (guess > 100) {
    alert('Please enter a number less than or equal to 100');
    return false;
  }
  return true;
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage('You guessed it right!');
    endGame();
  } else if (guess < randomNumber) {
    displayMessage('Number is low');
  } else if (guess > randomNumber) {
    displayMessage('Number is high');
  }
}

function displayGuess(guess) {
  userInput.value = '';
  guessSlot.innerHTML += `${guess}, `;
  remaining.innerHTML = `${10 - numGuess}`;
  numGuess++;
}

function displayMessage(mesg) {
  lowOrHig.innerHTML = `<h2>${mesg}</h2>`;
}

function endGame() {
  userInput.value = '';
  userInput.setAttribute('disabled', '');
  p.classList.add('button');
  p.innerHTML = `<button type="button" id="newGame">Start New Game</button>`;
  startover.appendChild(p);
  playGame = false;
  newGame();
}

function newGame() {
  const newGameButton = document.querySelector('#newGame');
  newGameButton.addEventListener('click', function () {
    randomNumber = parseInt(Math.random() * 100 + 1);
    preGuess = [];
    numGuess = 1;
    guessSlot.innerHTML = '';
    lowOrHig.innerHTML = '';
    remaining.innerHTML = '10';
    userInput.removeAttribute('disabled');
    startover.removeChild(p);
    playGame = true;
  });
}