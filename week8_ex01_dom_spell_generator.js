<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Magical Spell Generator</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 20px;
        }

        #spellArea {
            width: 300px;
            height: 100px;
            margin: 20px auto;
            border: 2px solid black;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 20px;
            background-color: lightgray;
        }

        button {
            padding: 10px 20px;
            margin: 10px;
            cursor: pointer;
        }

        ul {
            list-style-type: none;
            padding: 0;
        }
    </style>
</head>
<body>

    <!-- Task 1 -->
    <h1>Welcome to the Magical Spell Generator!</h1>

    <div id="spellArea">Your spell will appear here...</div>

    <!-- Task 2 -->
    <button id="generateButton">Generate Spell</button>
    <button id="resetButton">Reset</button>

    <ul id="ingredientsList">
        <li>Dragon Scale</li>
        <li>Phoenix Feather</li>
        <li>Unicorn Horn</li>
    </ul>

    <script>
        const generateButton = document.getElementById("generateButton");
        const resetButton = document.getElementById("resetButton");
        const spellArea = document.getElementById("spellArea");
        const ingredients = document.querySelectorAll("#ingredientsList li");

        // Generate random color
        function randomColor() {
            return "#" + Math.floor(Math.random() * 16777215).toString(16);
        }

        // Task 3, 4, and 5
        generateButton.addEventListener("click", function () {

            let count = 3;

            spellArea.textContent = count;

            const countdown = setInterval(() => {
                count--;

                if (count > 0) {
                    spellArea.textContent = count;
                } else {
                    clearInterval(countdown);

                    // Random ingredient
                    const randomIndex = Math.floor(Math.random() * ingredients.length);
                    const ingredient = ingredients[randomIndex].textContent;

                    // Display spell
                    spellArea.textContent = "Spell: " + ingredient;

                    // Change background color
                    spellArea.style.backgroundColor = randomColor();
                }
            }, 1000);
        });

        // Task 6
        resetButton.addEventListener("click", function () {
            spellArea.textContent = "Your spell will appear here...";
            spellArea.style.backgroundColor = "lightgray";
        });
    </script>

</body>
</html>