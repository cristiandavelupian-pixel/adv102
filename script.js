async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const users = await response.json();

        const container = document.getElementById("userContainer");

        users.forEach(user => {
            const userDiv = document.createElement("div");
            userDiv.classList.add("user");

            userDiv.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;

            container.appendChild(userDiv);
        });

    } catch (error) {
        console.error("Error:", error);
        document.getElementById("userContainer").innerHTML =
            "<p>Something went wrong while fetching data.</p>";
    }
}

fetchUsers();