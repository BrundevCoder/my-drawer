const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");

let x = 0;
let y = 0;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    if (event.key === "ArrowUp") {
        y -= 10;
    }
    if (event.key === "ArrowDown") {
        y += 10;
    }
    if (event.key === "ArrowLeft") {
        x -= 10;
    }
    if (event.key === "ArrowRight") {
        x += 10;
    }

    if (x < 0) x = 0;
    if (x > 700) x = 700;

    if (y < 0) y = 0;
    if (y > 400) y = 400;

    glass.style.left = x + "px";
    glass.style.top = y + "px";

    console.log(x, y)

    for (const candy of candies) {
        if (x === candy.offsetLeft - 10 && y === candy.offsetTop - 10) {
            candy.classList.add("big");
        }
        else {
            candy.classList.remove("big");
        }
    }
};