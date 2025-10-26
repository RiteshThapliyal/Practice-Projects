var on = document.querySelector("#on")

var off = document.querySelector("#off")

var bulb = document.querySelector(".bulb")

count = 0

let blow = () => {
    bulb.style.backgroundColor = "yellow"
    count = 1
}

let blow_off = () => {
    bulb.style.backgroundColor = "white"
    count = 0
}

on.addEventListener("click", blow)

off.addEventListener("click", blow_off)