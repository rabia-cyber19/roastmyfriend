
console.log("ROAST ZONE LOADED!");

document.addEventListener("DOMContentLoaded", function () {

    // ENTER WEBSITE
    const enterBtn = document.querySelector("#enterBtn");
    const welcome = document.querySelector("#welcomeScreen");
    const dashboard = document.querySelector("#mainScreen");

    if (enterBtn) {
        enterBtn.addEventListener("click", function () {
            welcome.classList.add("hidden");
            dashboard.classList.remove("hidden");
            window.scrollTo(0, 0);
        });
    }

    // ROAST GENERATOR
    const form = document.querySelector("#roastForm");
    const result = document.querySelector("#result");
    const roastText = document.querySelector("#roastText");
    const generateBtn = document.querySelector("#generateBtn");
    const againBtn = document.querySelector("#againBtn");

    async function generateRoast() {
        const name = document.querySelector("#friendName").value.trim();
        const details = document.querySelector("#friendDetails").value.trim();
        const category = document.querySelector('input[name="category"]:checked')?.value || "friendly";

        if (!name || !details) {
            alert("Enter your friend's details first!");
            return;
        }

        generateBtn.disabled = true;
        generateBtn.textContent = "SUMMONING ROAST...";

        result.classList.remove("hidden");
        roastText.textContent = "Preparing your roast...";

        try {
            const response = await fetch("/generate", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({name, details, category})
            });

            const data = await response.json();
            if (!response.ok) throw new Error("Generation failed");

            roastText.textContent = data.roast;

        } catch (error) {
            roastText.textContent = "Something went wrong! Try again.";
            console.error(error);
        }

        generateBtn.disabled = false;
        generateBtn.textContent = "UNLEASH THE ROAST 🔥";
    }

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            generateRoast();
        });
    }

    if (againBtn) {
        againBtn.addEventListener("click", generateRoast);
    }

});
