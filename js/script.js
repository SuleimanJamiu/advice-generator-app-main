const adviceId = document.getElementById("advice-id");
const adviceText = document.getElementById("advice-text");
const diceBtn = document.getElementById("dice-btn");

async function getAdvice() {
    try {
        const response = await fetch("https://api.adviceslip.com/advice");

        const data = await response.json();

        adviceId.textContent = `ADVICE #${data.slip.id}`;

        adviceText.textContent = `"${data.slip.advice}"`;

    } catch (error) {
        adviceText.textContent = "Failed to load advice.";
        console.error(error);
    }
}

// Load advice when the page opens
getAdvice();

// Load a new advice when the button is clicked
diceBtn.addEventListener("click", getAdvice);