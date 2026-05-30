// DOM Elements
const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const lengthInput = document.getElementById("length");
const message = document.getElementById("message");

// Characters
const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

// Generate Password Function
function generatePassword() {
  let password = "";
  let length = Number(lengthInput.value);

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);

    password += characters[randomIndex];
  }

  passwordInput.value = password;
  message.textContent = "✅ Password Generated!";
}

// Copy Password Function
function copyPassword() {
  if (passwordInput.value === "") {
    message.textContent = "⚠️ Generate a password first!";
    return;
  }

  navigator.clipboard.writeText(passwordInput.value);

  message.textContent = "📋 Password Copied!";
}

// Event Listeners
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

// Generate one password on page load
generatePassword();
