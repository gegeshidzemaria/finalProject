const userId = 8; 

const fullNameEl = document.getElementById("fullName");
const emailEl = document.getElementById("email");
const regDateEl = document.getElementById("regDate");

const fullNameInput = document.getElementById("fullNameInput");
const emailInput = document.getElementById("emailInput");

const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");


async function loadProfile() {
  try {
    const res = await fetch(`https://fakestoreapi.com/users/${userId}`);
    const user = await res.json();

    fullNameEl.textContent = `${user.name.firstname} ${user.name.lastname}`;
    emailEl.textContent = user.email;
   
    regDateEl.textContent = user.date ? new Date(user.date).toLocaleDateString() : "2021-21-09";

    fullNameInput.value = `${user.name.firstname} ${user.name.lastname}`;
    emailInput.value = user.email;

  } catch (err) {
    console.error("Error loading profile:", err);
  }
}

loadProfile();


editBtn.onclick = () => {
  fullNameEl.classList.add("hidden");
  emailEl.classList.add("hidden");

  fullNameInput.classList.remove("hidden");
  emailInput.classList.remove("hidden");

  editBtn.classList.add("hidden");
  saveBtn.classList.remove("hidden");
};


saveBtn.onclick = () => {
  fullNameEl.textContent = fullNameInput.value;
  emailEl.textContent = emailInput.value;

  fullNameEl.classList.remove("hidden");
  emailEl.classList.remove("hidden");

  fullNameInput.classList.add("hidden");
  emailInput.classList.add("hidden");

  editBtn.classList.remove("hidden");
  saveBtn.classList.add("hidden");

  alert("Profile updated!");
};

