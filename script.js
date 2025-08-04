
const HINTS = false;

document.addEventListener("DOMContentLoaded", () => {
    console.log("%cMeow! You found the console. 🐾", "color: purple; font-size: 16px;");
    if (HINTS) console.log("Hint: Check the Network tab for a failed API call. Look for a typo in the URL!");

    const catsContainer = document.getElementById("cats-container");
    const adoptButton = document.getElementById("adopt-button");
    const themeToggle = document.getElementById("theme-toggle");

    // Load theme from local storage
    const theme = localStorage.getItem("theme") || "light";
    document.body.className = theme;

    themeToggle.addEventListener("click", () => {
        const currentTheme = document.body.className === "light" ? "dark" : "light";
        document.body.className = currentTheme;
        localStorage.setItem("theme", currentTheme);
        console.log("Theme switched to", currentTheme);
        if (HINTS) console.log("Hint: You can also edit this directly in Application > Local Storage.");
    });

    // BROKEN fetch (bad URL + fake key)
    fetch("https://api.thecatapi.com/v1/imagez/search?limit=6", {
        headers: {
            "x-api-key": "FAKE_API_KEY_123"
        }
    })
        .then(response => response.json())
        .then(data => {
            catsContainer.innerHTML = "";
            data.forEach(cat => {
                const img = document.createElement("img");
                img.src = cat.url;
                catsContainer.appendChild(img);
            });
        })
        .catch(error => {
            console.error("Oh no, no cats today! Error:", error);
            catsContainer.innerHTML = "<p>Something went wrong. Check the console & network tab.</p>";
            if (HINTS) console.log("Hint: The URL endpoint may be incorrect. Compare it to The Cat API docs.");
        });

    // Broken adopt button handler
    adoptButton.addEventListener("click", () => {
        brokenAdoptFunction();
    });
});

function brokenAdoptFunction() {
    throw new Error("This function is broken! Fix me in the Sources tab.");
}
