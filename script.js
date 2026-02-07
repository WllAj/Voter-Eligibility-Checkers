// ================= DOM Manipulation =================
let countryInput = document.getElementById("country");
let countryError = document.getElementById("countryError");
let nameInput = document.getElementById("name");
let ageInput = document.getElementById("age");
let result = document.getElementById("result");

// ================= Event Handling =================
// Country input: Letters only
countryInput.addEventListener("input", function () {
  let value = this.value;

  // ================= Validation =================
  if (/[^a-zA-Z\s]/.test(value)) {
    countryError.textContent = "Error: Country waxaa lagu geli karaa letters only";
  } else {
    countryError.textContent = "";
  }

  // Remove numbers & symbols
  this.value = value.replace(/[^a-zA-Z\s]/g, "");
});

// name
nameInput.addEventListener("input", function() {
  this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
});

// ================= Event Handling =================
// Button click
document.getElementById("checkBtn").addEventListener("click", function () {

  // ================= Input Validation =================
  let name = nameInput.value.trim();
  let age = ageInput.value.trim();
  let country = countryInput.value.trim();

  if (name === "" || age === "" || country === "") {
    result.textContent = "Fadlan buuxi dhammaan xogta";
    result.style.color = "red";
    return;
  }

  if (isNaN(age) || age <= 0) {
    result.textContent = "Fadlan geli da' sax ah";
    result.style.color = "red";
    return;
  }

  // ================= Functions =================
  checkEligibility(name, age, country);
});

// ================= Functions & Conditions =================
function checkEligibility(name, age, country) {

  // ================= Real-Life Voting Scenario =================
  if (age >= 18) {
    result.textContent = name + ", Waad u qalantaa codeynta ee :" + country;
    result.style.color = "green";
  } else {
    result.textContent = name + ", Ma u qalantid codeynta";
    result.style.color = "red";
  }
}