let identity = document.querySelector("#identity")

let addButton = document.querySelector("#add")

let removeButton = document.querySelector("#remove")

addButton.addEventListener("click", function(){
    identity.innerHTML = "Friends"
    identity.style.color = "green"
    // addButton.innerHTML = "Added"
})

removeButton.addEventListener("click", function(){
    identity.innerHTML = "Stranger"
    identity.style.color = "red"
    // removeButton.innerHTML = "Removed"
})