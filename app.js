// 1. Select the button element from the DOM
let btn = document.querySelector("button");

// 2. Attach a click event listener with an inline callback function
btn.addEventListener("click", function () {
    // Select the h3 heading and update its text content to show the RGB string
    let h3 = document.querySelector("h3");
    let randomColor = getRandomColor();
    h3.innerText = randomColor;

    // Select the div container and apply the generated color as its background
    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;

    // Confirm update in the browser console
    console.log("color updated");
});

// 3. Helper function to generate a random RGB color value
function getRandomColor() {
    // Generate random integers between 0 and 254 for R, G, and B
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    // Construct the string using template literals: rgb(r, g, b)
    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}