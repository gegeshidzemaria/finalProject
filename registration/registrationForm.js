const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const repeatPassword = document.getElementById("repeatPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const repeatError = document.getElementById("repeatError");

const modal = document.getElementById("successModal");
const closeModalButton = document.getElementById("closeModal");

const showPassword = document.getElementById("showPassword");
const showRepeatPassword = document.getElementById("showRepeatPassword");


async function prefillUser(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/users/${id}`);
    const user = await response.json();

    nameInput.value = `${user.name.firstname} ${user.name.lastname}`;
    emailInput.value = user.email;
  } catch (err) {
    console.log("User fetch failed", err);
  }
}


prefillUser(8);


showPassword.addEventListener("change", () => {
  passwordInput.type = showPassword.checked ? "text" : "password";
});

showRepeatPassword.addEventListener("change", () => {
  repeatPassword.type = showRepeatPassword.checked ? "text" : "password";
});


form.addEventListener("submit", (event) => {
  event.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  repeatError.textContent = "";

  let hasError = false;

  if (nameInput.value.trim().length < 3) {
    nameError.textContent = "მინიმუმ 3 სიმბოლო";
    hasError = true;
  }

  if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
    emailError.textContent = "გთხოვთ სწორად შეიყვანოთ Email";
    hasError = true;
  }

  if (
    passwordInput.value.length < 8 ||
    !/[A-Z]/.test(passwordInput.value) ||
    !/[0-9]/.test(passwordInput.value) ||
    !/[!@#$%^&*]/.test(passwordInput.value)
  ) {
    passwordError.textContent =
      "პაროლი არ აკმაყოფილებს მოთხოვნებს, გთხოვთ დარწმუნდით,რომ პაროლი შეიცავს ერთ დიდ ასოს,ციფრს და ნიშანს [!@#$%^&*]";
    hasError = true;
  }

  if (passwordInput.value !== repeatPassword.value) {
    repeatError.textContent = "პაროლები არ ემთხვევა";
    hasError = true;
  }

  if (!hasError) {
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: nameInput.value,
        email: emailInput.value,
      })
    );

    modal.style.display = "flex";
  }
});


closeModalButton.addEventListener("click", () => {
  modal.style.display = "none";
  window.location.href = "../products/products.html";
});

document.querySelectorAll('a[href*="logIn.html"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "../logIn/logIn.html";
  });
  
});

