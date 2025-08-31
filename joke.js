const btnEl = document.getElementById("btn");
const jokeEl = document.getElementById("joke");

const apiURL = "https://v2.jokeapi.dev/joke/Any?amount=30";

async function getJoke() {
  try {
    btnEl.innerText = "Loading...";
    btnEl.disabled = true;
    jokeEl.innerText = "Fetching a joke...";

    const response = await fetch(apiURL);
    const data = await response.json();

    console.log("API Response:", data); 

    const randomIndex = Math.floor(Math.random() * data.jokes.length);
    const randomJoke = data.jokes[randomIndex];

    if (randomJoke.type === "single") {
      jokeEl.innerText = randomJoke.joke;
    } else if (randomJoke.type === "twopart") {
      jokeEl.innerText = randomJoke.setup + " — " + randomJoke.delivery;
    }

    btnEl.innerText = "Get a joke";
    btnEl.disabled = false;
  } catch (error) {
    console.error("Error:", error);
    jokeEl.innerText = "An error happened, try again later.";
    btnEl.innerText = "Get a joke";
    btnEl.disabled = false;
  }
}

getJoke();
btnEl.addEventListener("click", getJoke);
