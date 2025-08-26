// selectors
let img = document.querySelector(".img");

let container = document.querySelector(".container");

//change src phone function

function phones(phone) {
    img.src = phone;
}

// change the background color

function colors(color) {
    container.style.background = color;
}


//open menu function
 function toggleMenu() {
    document.querySelector(".nav_links").classList.toggle("active");
  }