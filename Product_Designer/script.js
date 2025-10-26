let main_html = document.querySelector(".main")

let cursor_move = document.querySelector(".cursor")

main_html.addEventListener("mousemove", function(details){
    cursor_move.style.left = details.x + "px"
    cursor_move.style.top = details.y + "px"
})
