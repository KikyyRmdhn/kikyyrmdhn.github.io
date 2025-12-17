const menuIcon = document.getElementById("menu");
const menuList = document.getElementById("list");

menuIcon.addEventListener("click", () => {
    menuList.classList.toggle("hide")
});



const namaList = ["Progammer", "Designer", "IoT Engineer", "Robotik Engineer"];
let i = 0;
const text = document.getElementById("nama");

function changeSmooth() {
  text.style.opacity = 0;
  setTimeout(() => {
    text.textContent = namaList[i];
    text.style.opacity = 1;
  }, 600);
  i = (i + 1) % namaList.length;
}

changeSmooth();
setInterval(changeSmooth, 2500);
