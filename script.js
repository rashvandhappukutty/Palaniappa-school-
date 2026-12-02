const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && !event.target.classList.contains("button")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const classSelect = document.querySelector("#applying-class");
const feeMessage = document.querySelector("#fee-message");
const streamField = document.querySelector("#stream-field");
const admissionsForm = document.querySelector("#admissions-form");

if (classSelect instanceof HTMLSelectElement && feeMessage && streamField) {
  classSelect.addEventListener("change", () => {
    const selectedClass = classSelect.value;
    feeMessage.textContent = selectedClass
      ? `For the current ${selectedClass} fee structure, contact the admissions team directly.`
      : "Select a class to see how to ask about its fees.";

    streamField.hidden = selectedClass !== "Grade XI" && selectedClass !== "Grade XII";
  });
}

if (admissionsForm instanceof HTMLFormElement) {
  admissionsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formStatus = document.querySelector("#form-connection-status");
    if (formStatus) {
      formStatus.textContent = "This form is a preview and is not connected. No information was sent or saved. Please contact admissions by phone or email.";
    }
  });
}
