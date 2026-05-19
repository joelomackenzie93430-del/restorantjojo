

console.log("JavaScript connecté !");


const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");

burger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});





// SLIDER ABOUT IMAGE

const images = [

    "restorant.jpg",
    "cream.jpg",
    "somon.jpg",
    "steak.jpg"

];

let index = 0;

const slider = document.getElementById("slider");

setInterval(() => {

    index++;

    if(index >= images.length){
        index = 0;
    }

    slider.src = images[index];

}, 3000);


// RESERVATION WHATSAPP
document.getElementById("reservationForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let people = document.getElementById("people").value;
    let date = document.getElementById("date").value;
    let message = document.getElementById("message").value;

    let phone = "243904601788"; // 👉 ton numéro WhatsApp

    let text =
`🍽️ Nouvelle réservation restaurant

Nom: ${name}
Personnes: ${people}
Date: ${date}
Message: ${message}`;

    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);

    window.open(url, "_blank");

    document.getElementById("reservationForm").reset();
});


