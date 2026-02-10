const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username"); 
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  usernameError.textContent = "";
  passwordError.textContent = "";

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username) {
    usernameError.textContent = "გთხოვთ შეიყვანოთ Username";
    return;
  }

  if (!password) {
    passwordError.textContent = "გთხოვთ შეიყვანოთ პაროლი";
    return;
  }

  try {
    const response = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });

    const result = await response.json();

    if (result.token) {
      localStorage.setItem("token", result.token);
      window.location.href = "../products/products.html"; 
    } else {
      passwordError.textContent = "არასწორი მონაცემები";
    }

  } catch (error) {
    console.error(error);
    alert("Username და პაროლი არასწორია");
  }
}); 

