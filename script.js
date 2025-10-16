/* Recive the elements from document*/
const timerDiv = document.querySelector(".timer");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const testWrapper = document.querySelector(".test-wrapper")
const resetButton = document.querySelector("#reset");

/*Set the variabels*/
var timer = [0,0,0,0];
var started = false;
var interval;

function leadingZero(val){

    /*The leadingZero function for show timer more sorter */
    
    if(val <= 9){
        val = "0"+val;
    }

    return val;

}

function runTimer(){

    /* run timer for configurate the timer and warm it up to start */

    let currentTime = leadingZero(timer[0]) + ":" + leadingZero(timer[1]) + "." + leadingZero(timer[2]);

    timerDiv.innerHTML = currentTime;

    timer[3]++;
    timer[0] = Math.floor(timer[3]/100/60);
    timer[1] = Math.floor((timer[3]/100)-(timer[0]*60));
    timer[2] = Math.floor((timer[3])-((timer[0]*6000) + timer[1]*100));

}

function start(){

    /* Start function for start the timer after user starts typing */

    if(!started){

        /* Check the timer is not started for the calibrate the timer after start when user typing */

        interval = setInterval(runTimer, 10);
        started = true;

    }

}

function spellCheck(){

    /* Check the typed text with test text */

    let enteredText = testArea.value;
    let liveCheck = originText.substring(0,enteredText.length);

    if(enteredText == originText){

        /* If the entred text equals to test text completedly */

        testWrapper.style.borderColor = "green";
        clearInterval(interval);

    }else{

        if(enteredText == liveCheck){

            /* If the entred text equals to a part of test text */

            testWrapper.style.borderColor = "yellow";

        }else{

            /* When user types incorrect text */

            testWrapper.style.borderColor = "red";

        }
    }

}

function reset(){

    /* reset the test process when user pressed the reset button */

    timer = [0,0,0,0];
    started = false;
    timerDiv.innerHTML = "00:00.00";
    testArea.value = "";
    testWrapper.style.borderColor = "gray";

    clearInterval(interval);

}


/* run functions on the specified events */

testArea.addEventListener("keypress",start);
testArea.addEventListener("keyup", spellCheck);
resetButton.addEventListener("click",reset);