let body = document.body;
let btn = document.getElementById("toggle")
let sky = document.getElementById("sky")

function updateView(){
    if(body.classList.contains('night')) {
        btn.textContent.concat = "Night"        
    }
}