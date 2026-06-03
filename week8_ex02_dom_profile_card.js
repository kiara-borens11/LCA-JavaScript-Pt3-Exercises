<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dynamic Profile Card</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f4f4f4;
        }

        #profileCard {
            text-align: center;
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            width: 300px;
        }

        #profileImage {
            border-radius: 50%;
            margin-bottom: 10px;
        }

        button {
            margin: 5px;
            padding: 8px 12px;
            cursor: pointer;
        }

        .active-status {
            background-color: lightgreen;
            border: 2px solid green;
        }
    </style>
</head>
<body>

    <div id="profileCard">
        <img id="profileImage" src="https://placehold.co/100x100" alt="Profile Image">

        <h2 id="profileName">Kiara Borens</h2>

        <p id="profileRole">Software Developer</p>

        <p id="profileBio">
            Passionate about coding and learning new technologies.
        </p>

        <button id="updateNameBtn">Update Name</button>
        <button id="updateRoleBtn">Update Role</button>
        <button id="toggleStatusBtn">Toggle Active Status</button>
        <button id="changeImageBtn">Change Image</button>
    </div>

    <script>
        // Update Name
        document.getElementById("updateNameBtn").addEventListener("click", function () {
            let newName = prompt("Enter a new name:");

            if (newName) {
                document.getElementById("profileName").textContent = newName;
            }
        });

        // Update Role
        document.getElementById("updateRoleBtn").addEventListener("click", function () {
            let newRole = prompt("Enter a new role:");

            if (newRole) {
                document.getElementById("profileRole").textContent = newRole;
            }
        });

        // Toggle Active Status
        document.getElementById("toggleStatusBtn").addEventListener("click", function () {
            document.getElementById("profileCard").classList.toggle("active-status");
        });

        // Change Profile Image
        document.getElementById("changeImageBtn").addEventListener("click", function () {
            let newImageURL = prompt("Enter a new image URL:");

            if (newImageURL) {
                document.getElementById("profileImage").src = newImageURL;
            }
        });
    </script>

</body>
</html>