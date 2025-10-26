// code to guess the same number as system generate

const prompt = require("prompt-sync")();

chances = 0

while (true){
    result = Math.floor(Math.random() * (100 - 1 + 1)) + 1
    // console.log(result)  // just to test the code is generating number or not
    user_input = prompt("Guess any number between 1 to 100: ")

    if (user_input == result){
        console.log("Your input is",user_input,"is same as system",result)
        console.log("You take",chances,"to guess the correct number.")
        console.log("You score is:",chances)
        break
    }else if (chances == 100){
        console.log("You lost the Game, Try next Time.")
        break
    }else {
        console.log("Your Guess",user_input,"is not same as system",result)
    }

    chances += 1

    console.log("You have",100 - chances,"chances.")

}


//  -------------- Recorrected code --------------- //

// const prompt = require("prompt-sync")();

chances = 0

while (true){
    machine_input = Math.floor(Math.random() * 100) + 1
    user_input = prompt("Guess any number between 1 to 100: ")

    if (user_input == machine_input){
        console.log("Your input is - ",user_input,", same as system - ",machine_input)
        console.log("You take",chances,"chances to guess the correct number.")
        console.log("You score is:",100 - chances)
        break
    }else if (chances == 100){
        console.log("You lost the Game, Try next Time.")
        break
    }else {
        console.log("Your Guess - ",user_input,", is not same as system - ",machine_input)
    }

    chances += 1

    console.log("You have",100 - chances,"chances.")

}