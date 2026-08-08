const button = document.querySelector("#flipBtn");
const resetBtn = document.querySelector("#resetBtn");
const coin = document.querySelector("#coin");
const result = document.querySelector("#result");
const history = document.querySelector("#history");

let lastFive = [];

button.addEventListener("click", flipCoin);
resetBtn.addEventListener("click", resetHistory);

async function flipCoin() {

    button.disabled = true;

    coin.textContent = "...";
    result.textContent = "Flipping...";

    // Fake animation delay
    await new Promise(resolve => setTimeout(resolve, 700));

    // Ask the server to flip the coin
    const response = await fetch("/flip", {
        method: "POST"
    });

    const data = await response.json();

    coin.textContent =
        data.result === "Heads" ? "H" : "T";

    result.textContent =
        `Server says: ${data.result}`;

    // Add newest result to the beginning of the array
    lastFive.unshift(data.result);

    // Keep only the last 5 flips
    if (lastFive.length > 5) {
        lastFive.pop();
    }

    displayHistory();

    button.disabled = false;
}

function displayHistory() {

    history.innerHTML = "";

    lastFive.forEach(flip => {

        const li = document.createElement("li");
        li.textContent = flip;
        history.appendChild(li);

    });

}

function resetHistory() {

    lastFive = [];

    history.innerHTML = "";

    coin.textContent = "?";
    result.textContent = "";

}