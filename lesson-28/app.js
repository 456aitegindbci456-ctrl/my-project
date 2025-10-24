let increment = document.getElementById("increment")
let count = document.getElementById("counter")
let decrement = document.getElementById("decrement")

let value = 0

increment.onclick = function(){
    value--
    count.textContent = value
}

decrement.onclick = function(){
    value++
    count.textContent = value
}

let reset = document.getElementById("reset")

decrement.onclick = function(){
    value=0
    count.textContent = value
}