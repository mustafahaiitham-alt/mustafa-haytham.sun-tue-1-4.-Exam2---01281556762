let nameInput = document.getElementById("nameInput");
let phoneInput = document.getElementById("phoneInput");
let passInput = document.getElementById("passInput");
let emailInput = document.getElementById("emailInput");
let ageInput = document.getElementById("ageInput");
let rePassInput = document.getElementById("rePassInput");
let submitBtn = document.getElementById("submitBtn");

submitBtn.disabled = true;

const inputs = [nameInput, phoneInput, emailInput, ageInput, passInput, rePassInput];

function setValid(input) {
    input.classList.add("valid");
    input.classList.remove("invalid");
}

function setInvalid(input) {
    input.classList.add("invalid");
    input.classList.remove("valid");
}

function checkName() {
    if (/^[a-zA-Z ]{3,}$/.test(nameInput.value)) {
        setValid(nameInput);
        return true;
    }
    setInvalid(nameInput);
    return false;
}

function checkPhone() {
    if (/^[0-9]{10,15}$/.test(phoneInput.value)) {
        setValid(phoneInput);
        return true;
    }
    setInvalid(phoneInput);
    return false;
}

function checkEmail() {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(emailInput.value)) {
        setValid(emailInput);
        return true;
    }
    setInvalid(emailInput);
    return false;
}

function checkAge() {
    const age = Number(ageInput.value);
    if (age >= 16 && age <= 90) {
        setValid(ageInput);
        return true;
    }
    setInvalid(ageInput); return false;
}

function checkPassword() {
    if (passInput.value.length >= 6) {
        setValid(passInput);
        return true;
    }
    setInvalid(passInput);
    return false;
}

function checkRePass() {
    if (passInput.value === rePassInput.value && passInput.value.length >= 6) {
        setValid(rePassInput);
        return true;
    }
    setInvalid(rePassInput);
    return false;
}

function checkAll() {
    submitBtn.disabled = !(checkName() && checkPhone() && checkEmail() && checkAge() && checkPassword() && checkRePass());
}

inputs.forEach(input => input.addEventListener("input", checkAll));

submitBtn.addEventListener("click", () => {
    alert("Submit Successful");
    inputs.forEach(input => {
        input.value = "";
        input.classList.remove("valid", "invalid");
    });
    submitBtn.disabled = true;
});
