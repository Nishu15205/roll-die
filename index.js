const rollDice = [
    { number: "Dice Roll 1", photoUrl: "one.png" },
    { number: "Dice Roll 2", photoUrl: "two.png" },
    { number: "Dice Roll 3", photoUrl: "three.png" },
    { number: "Dice Roll 4", photoUrl: "four.png" },
    { number: "Dice Roll 5", photoUrl: "five.png" },
    { number: "Dice Roll 6", photoUrl: "six.png" },
];

const rollList = document.querySelector(".list");
const imgEl = document.querySelector(".image"); // clickable dice image

function update() {
    // Trigger the flip animation
    imgEl.classList.add("flip");

    // Remove flip class after animation to allow repeated use
    setTimeout(() => {
        imgEl.classList.remove("flip");
    }, 600);

    // Random roll
    const idx = Math.floor(Math.random() * rollDice.length);
    const { number, photoUrl } = rollDice[idx];

    // Update dice image with roll result (optional)
    imgEl.src = photoUrl;

    // Add to history list
    const listElement = document.createElement("li");
    listElement.classList.add("list-Element");

    const listImg = document.createElement("img");
    listImg.classList.add("list-Img");
    listImg.src = photoUrl;

    const listNum = document.createElement("p");
    listNum.classList.add("list-Num");
    listNum.innerText = number;

    listElement.appendChild(listImg);
    listElement.appendChild(listNum);
    rollList.appendChild(listElement);
}

// Click event on the dice image
imgEl.addEventListener("click", update);
