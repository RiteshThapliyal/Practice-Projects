let box = document.querySelector(".container")

let heart = document.querySelector("i")

let effect_insta = () => {
    heart.style.transform = "translate(-50%, -50%) scale(1)";
    heart.style.transition = "all ease .3s" 
    heart.style.color = "red"
    setTimeout(function(){
        heart.style.transform = "translate(-50%, -50%) scale(0)"
    }, 1000)  
}

box.addEventListener("dblclick", effect_insta)