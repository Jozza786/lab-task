const form = document.getElementById("joinForm");
const success = document.getElementById("success");

// get an input's value by id
const value = (id) => document.getElementById(id).value;

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload

  const name = value("name").trim();
  const password = value("password");
  const confirm = value("confirm");

  // each error is a message, or "" if the field is fine
  const errors = {
    name: name.length < 3 ? "Name must be at least 3 characters" : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email").trim()) ? "" : "Enter a valid email",
    phone: /^03\d{9}$/.test(value("phone").trim()) ? "" : "Phone must be 11 digits starting with 03",
    password: /^(?=.*\d).{8,}$/.test(password) ? "" : "8+ characters with one digit",
    confirm: confirm !== "" && confirm === password ? "" : "Passwords do not match",
    terms: document.getElementById("terms").checked ? "" : "You must accept the terms",
  };

  // show all errors together
  Object.keys(errors).forEach((key) => {
    document.getElementById(key + "Error").textContent = errors[key];
  });

  // valid only if every message is empty
  const valid = Object.values(errors).every((msg) => msg === "");
  success.classList.toggle("d-none", !valid);

  if (valid) {
    success.textContent = `Welcome to FitZone, ${name}`;
    form.reset(); // clear the form
  }
});
