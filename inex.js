let gameName='Guess the Word';
document.title=gameName;
document.querySelector('h1').innerHTML=gameName;
document.querySelector('footer').innerHTML=`${gameName} Created by Elzero 2024`;


// create words
let word='';
let listOfWords=['Elzero','Update','Delete','Mainly','School','Master','Branch'];
word=listOfWords[Math.floor(Math.random()*listOfWords.length)].toLowerCase();
// console.log(word);
// function of inputs
let numberOfTries = 5;
let numberOfLetters=6;
let currentTry = 1;
let message=document.querySelector('.message');
let numberOfHints=2;
document.querySelector('.hint span').innerHTML=numberOfHints+' ';


function createBoxesOfLetters(){

    let inputsContainer=document.querySelector('.inputs');
    for (let i = 1; i <= numberOfTries; i++) {
        let tryDiv=document.createElement('div');
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML=`<span>try${i}</span>`;

        if(i!=1) tryDiv.classList.add('disabled-input');

        for(let j=1;j<=numberOfLetters;j++){
            let feild=document.createElement('input');
            feild.type='text';
            feild.id=`guess${i}-letter${j}`;
            feild.setAttribute('maxLength',1);
            tryDiv.appendChild(feild);
        }
        inputsContainer.appendChild(tryDiv);

    }
    inputsContainer.children[0].children[1].focus(); // to make focus in the first input whenload the page

    const inputInDisaple=document.querySelectorAll('.disabled-input input');
    for(let i=0;i<inputInDisaple.length;i++){
        inputInDisaple[i].disabled=true;
    }
    let inputs=Array.from(document.querySelectorAll('.inputs input'));
    for(let k=0;k<inputs.length;k++){
        inputs[k].addEventListener('keydown',function(eventInfo){
            let currentIndex=inputs.indexOf(eventInfo.target)
            if(eventInfo.key==='ArrowRight'){
                let nextIndex=currentIndex+1;
                if(nextIndex<inputs.length){
                    inputs[nextIndex].focus();
                }
            }
            if(eventInfo.key==='ArrowLeft'){
                let preIndex=currentIndex-1;
                if(preIndex>=0){
                    inputs[preIndex].focus();
                }
            }
            if(eventInfo.key==='Backspace'){
                let preIndex=currentIndex-1;
                if(preIndex>=0){
                    eventInfo.target.value="";
                    inputs[preIndex]=='';
                    inputs[preIndex].focus();
                }
            }
            // console.log("heeo ");
        });
    }
}

guessButton=document.querySelector('.check');

guessButton.addEventListener('click',handTheGuessLetter);
function handTheGuessLetter() {
    let successFlag=true;
    for (let i = 1; i <= numberOfLetters; i++) {
        const inputs=document.querySelector(`#guess${currentTry}-letter${i}`);
        const letter=inputs.value.toLowerCase();
        const actualLetter=word[i-1];
       if(letter === actualLetter){
        inputs.classList.add('in-place');
       }
       else if(word.includes(letter)&& letter!=''){
        inputs.classList.add('not-in-place');
        successFlag=false;
       }
       else{
        inputs.classList.add('no');
        successFlag=false;
       }
    }
     // check if win or loss
     if(successFlag){
        message.innerHTML=`You Win  To Guess the word <span> ${word} </span>`;
       let allDiv= document.querySelectorAll('.inputs > div');
       for(let m=0;m<allDiv.length;m++){
            allDiv[m].classList.add('disabled-input')
       }
       guessButton.disabled=true; // disapled check buuton after success.
       hintButton.disabled=true;
   }
    else{
        document.querySelector(`.try-${currentTry}`).classList.add('disabled-input');
        let currentInput=document.querySelectorAll(`.try-${currentTry} input`);
        for (let index = 0; index < currentInput.length; index++) {
                currentInput[index].disabled=true;
        }
        currentTry++;
        
        let nextInput=document.querySelectorAll(`.try-${currentTry} input`);
        for(let i=0;i<nextInput.length;i++){
            nextInput[i].disabled=false;
        }
        if(currentTry<=numberOfTries){
            document.querySelector(`.try-${currentTry}`).classList.remove("disabled-input");
            nextInput[0].focus(); 
        }
        else{
            guessButton.disabled=true; // disapled check buuton after success.
            hintButton.disabled=true;
            message.innerHTML=`You Lose  To Guess the word <span> ${word} </span>`;
        }
    }
}


//get Hints

const hintButton=document.querySelector('.hint');
console.log(hintButton);

hintButton.addEventListener('click',getHint)


function getHint(){
    if(numberOfHints>0){
        numberOfHints--;
        document.querySelector('.hint span').innerHTML=numberOfHints+' ';
    }
    if(numberOfHints===0){
        hintButton.disabled=true;
    }

    const enableInput=document.querySelectorAll('.inputs input:not([disabled])');
    // console.log(enableInput);
    const emptyEnableInput=Array.from(enableInput).filter((input)=>input.value===''); 
    // console.log(emptyEnableInput);
    if(emptyEnableInput.length>0){

        const randomIndex=Math.floor(Math.random()*emptyEnableInput.length);
        const randomInput=emptyEnableInput[randomIndex];
        console.log(randomInput);
         // index of input to match with the index of letter in the word
         const indexToFill=Array.from(enableInput).indexOf(randomInput);
         console.log(indexToFill);
         if(indexToFill!=-1){
            randomInput.value=word[indexToFill];
            randomInput.focus();
         }
    }
}



window.onload=function(){
    createBoxesOfLetters();
}
