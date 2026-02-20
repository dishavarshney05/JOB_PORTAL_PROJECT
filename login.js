document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    // Simple client-side validation
    if (username === "admin" && password === "password123") {
        errorMessage.textContent = "";
        alert("Login successful!");
        // Redirect to a different page or perform any other action here
        window.location.href = "index.html"; // Example: redirecting to the main page
    } else {
        errorMessage.textContent = "Invalid username or password!";
    }
});
