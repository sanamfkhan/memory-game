"use strict";
const cards = document.querySelectorAll(".card");
const imgsContainer = document.querySelectorAll(".element");
const imgs = document.querySelectorAll(".element img");
const restartBtn = document.querySelector("button");
const numberOfMoves = document.querySelector(".moves");
const bestScore = document.querySelector(".best--score");
const bestTime = document.querySelector(".best--time");
const time = document.querySelector(".time");
const totalTime = document.querySelector(".tot-time");
const totalMoves = document.querySelector(".tot-moves");
const done = document.querySelector(".done");
const again = document.querySelector(".again");
const popup = document.getElementById("matchPopup");

function showPopup(message) {
  popup.textContent = message;
  popup.style.display = "block";

  setTimeout(() => {
    popup.style.display = "none";
  }, 1500);
}

let activeCard,
	numberOfActiveCards = 0,
	solved = 0,
	moves = 0,
	best = -1,
	best_Time = -1,
	intervalId = null,
	elapsedTime = null;

const startTimer = () => {
	if (intervalId) {
		clearInterval(intervalId);
	}

	elapsedTime = 0;

	time.textContent = elapsedTime;

	intervalId = setInterval(() => {
		elapsedTime++;

		time.textContent = elapsedTime;
	}, 1000);
};

const updateMoves = (moves) => {
	numberOfMoves.textContent = moves;
};

const generateRandomimgs = () => {
	let arr = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
	arr = arr.sort(() => Math.random() - 0.5);
	for (let i = 0; i < 16; i++) {
		imgs[i].src = `css/imgs/${arr[i]}.jpg`;
	}
};
const init = () => {
	generateRandomimgs();
	imgsContainer.forEach((img) => {
		img.style.opacity = 0;
		img.style.transform = "translate(-50%, -50%) rotateY(-180deg)";
	});
	cards.forEach((card) => {
		card.style.transform = " translate(-50%, -50%) rotateY(180deg)";
	});

	startTimer();

	numberOfMoves.textContent = "0";
	solved = 0;
	if (best === -1) {
		bestScore.textContent = "";
	} else bestScore.textContent = best;

	if (best_Time === -1) {
		bestTime.textContent = "";
	} else bestTime.textContent = best_Time;

	done.classList.add("hidden");
	moves = 0;
};

restartBtn.addEventListener("click", () => {
	init();
});

function showPopup(message) {
    popup.textContent = message;

  popup.style.position = "fixed";
  popup.style.top = "50%";
  popup.style.left = "50%";
  popup.style.transform = "translate(-50%, -50%)";
  popup.style.background = "#fff6fb";
  popup.style.color = "#b24c6c";
  popup.style.fontSize = "18px";
  popup.style.padding = "25px 35px";
  popup.style.borderRadius = "20px";
  popup.style.boxShadow = "0 15px 35px rgba(178, 76, 108, 0.3)";
  popup.style.zIndex = "9999";
  popup.style.display = "block";
  popup.style.textAlign = "center";
  popup.style.maxWidth = "80%";

  setTimeout(() => {
    popup.style.opacity = "0";
    popup.style.transform = "translate(-50%, -50%) scale(0.95)";
  }, 3000);

  setTimeout(() => {
    popup.style.display = "none";
    popup.style.opacity = "1";
    popup.style.transform = "translate(-50%, -50%) scale(1)";
  }, 3500);
}

function showFinalPopup() {
  popup.textContent = "My biggest promise? I choose to be yours. Every time. ❤️";

   popup.style.position = "fixed";
  popup.style.top = "50%";
  popup.style.left = "50%";
  popup.style.transform = "translate(-50%, -50%)";
  popup.style.background = "#fff0f6";
  popup.style.color = "#b03060";
  popup.style.fontSize = "22px";
  popup.style.padding = "35px 50px";
  popup.style.borderRadius = "25px";
  popup.style.boxShadow = "0 20px 40px rgba(176, 48, 96, 0.35)";
  popup.style.zIndex = "9999";
  popup.style.display = "block";
  popup.style.textAlign = "center";
}

init();
cards.forEach((card) =>
	card.addEventListener("click", (e) => {
		if (Number(card.children[0].style.opacity) === 0) {
			card.style.transform = " translate(-50%, -50%) rotateY(-180deg)";
			card.children[0].style.transform =
				"translate(-50%, -50%) rotateY(-180deg)";
			card.children[0].style.opacity = 1;
			moves++;
			numberOfActiveCards++;
			updateMoves(moves);
			if (numberOfActiveCards === 1) activeCard = card;
			else {
				numberOfActiveCards = 0;
				if (
					activeCard.children[0].children[0].src ===
					card.children[0].children[0].src
				) {
					/* activeCard.children[0].style.opacity = "50%";
					card.children[0].style.opacity = "50%"; */
					  activeCard.classList.add("matched");
  card.classList.add("matched");
					solved++;
					
const imgSrc = card.children[0].children[0].src;
const imgNumber = imgSrc.split("/").pop().split(".")[0];

const loveMessages = {
 1: "I promise you'll always get the window seat 🪟",
  2: "I promise you'll always get the bigger cup of coffee ☕",
  3: "I promise to let you be mad… without getting mad back at you💛",
  4: "I promise to hold your hand wherever we go 🤝",
  5: "I promise to be your biggest supporter, always 📣",
  6: "I promise to do the ickiest thing so you never have to 😌",
  7: "I promise to remember every tiny detail you tell me ✨",
  8: "I promise to be there in your silence and your chaos ❤️"
};

showPopup(loveMessages[imgNumber] || "You found a match 💚");
				} else {
					setTimeout(() => {
						card.style.transform = " translate(-50%, -50%) rotateY(180deg)";
						card.children[0].style.transform =
							"translate(-50%, -50%) rotateY(-180deg)";
						card.children[0].style.opacity = 0;
						activeCard.style.transform =
							" translate(-50%, -50%) rotateY(180deg)";
						activeCard.children[0].style.transform =
							"translate(-50%, -50%) rotateY(-180deg)";
						activeCard.children[0].style.opacity = 0;
					}, 600);
				}
			}
			if (solved === 8) {
				solved = 0;
				clearInterval(intervalId);
				setTimeout(() => {
  showFinalPopup();
}, 1200);
				if (best === -1 || moves < best) {
					best = moves;
				}

				if (best_Time === -1 || elapsedTime < best_Time)
					best_Time = elapsedTime;

				totalMoves.textContent = moves;
				totalTime.textContent = elapsedTime;
				setTimeout(() => {
					done.classList.remove("hidden");
				}, 500);
				again.addEventListener("click", init);
			}
		}
	})
);
