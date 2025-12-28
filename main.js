const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

loginBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        message.textContent = "❗ Please fill all fields";
        message.style.color = "red";
        return;
    }

    if (password.length < 6) {
        message.textContent = "❗ Password must be at least 6 characters";
        message.style.color = "red";
        return;
    }

    message.textContent = "✅ Login successful (UI only)";
    message.style.color = "green";

    emailInput.value = "";
    passwordInput.value = "";
});
