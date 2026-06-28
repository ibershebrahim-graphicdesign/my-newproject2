// ======================
// 🎵 MUSIC CONTROL
// ======================
const music = document.getElementById("music");
music.loop = true;

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

// ======================
// ⏳ COUNTDOWN TIMER
// ======================
const weddingDate = new Date("Dec 20, 2026 15:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("timer").innerHTML =
    `${days}d ${hours}h ${minutes}m ${seconds}s`;

}, 1000);

// ======================
// 💌 RSVP SYSTEM (Google Sheets)
// ======================
function sendRSVP() {

  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    attendance: document.getElementById("attendance").value,
    message: document.getElementById("message").value
  };

  fetch("https://script.google.com/macros/s/AKfycbxagekGeU3y5ySveVS4qw9UvaD0ImUCt8tZG31diVifiA3xTpxCPAFN8DvdFwRXkxEzng/exec", {
    method: "POST",
    body: JSON.stringify(data)
  })
  .then(() => {
    alert("RSVP Sent 💌");
  })
  .catch((error) => {
    console.log(error);
    alert("Failed to send RSVP");
  });
}
function heart(){

let h=document.createElement("div");

h.className="heart";

h.innerHTML="❤";

h.style.left=Math.random()*100+"vw";

document.body.appendChild(h);

setTimeout(()=>{
h.remove();
},6000);

}

setInterval(heart,700);
h.style.fontSize = "25px";
function heart() {

    let h = document.createElement("div");

    h.className = "heart";

    h.innerHTML = "❤";

    h.style.left = Math.random() * 100 + "vw";

    // Random size (12px–40px)
    h.style.fontSize = (12 + Math.random() * 28) + "px";

    document.body.appendChild(h);

    setTimeout(() => {
        h.remove();
    }, 6000);

}

setInterval(heart, 700);
const sizes = ["14px","25px", "38px", "50px"];

h.style.fontSize = sizes[Math.floor(Math.random() * sizes.length)];
const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".fade-section").forEach(section=>{

observer.observe(section);

});