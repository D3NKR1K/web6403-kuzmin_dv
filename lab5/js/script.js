class User {
    constructor(login, password, agreement) {
        this.login = login;
        this.password = password;
        this.agreement = agreement;
    }

    print() {
        console.log(
            "Данные пользователя:\n" +
            `  Логин: ${this.login}\n` +
            `  Пароль: ${this.password}\n` +
            `  Согласие на обработку данных: ${this.agreement ? "да" : "нет"}`
        );
    }
}

const form = document.getElementById("login-form");
const loginInput = document.getElementById("login");
const passwordInput = document.getElementById("password");
const agreementInput = document.getElementById("agreement");
const loginHint = document.getElementById("login-hint");
const passwordHint = document.getElementById("password-hint");
const agreementHint = document.getElementById("agreement-hint");
const formStatus = document.getElementById("form-status");

function setFieldState(input, hint, isValid, message = "") {
    hint.textContent = isValid ? "" : message;
    hint.className = "form__hint " + (isValid ? "form__hint_valid" : "form__hint_error");

    if (input.type !== "checkbox") {
        input.className = "form__input " + (isValid ? "form__input_valid" : "form__input_error");
    }
}

function validateLogin() {
    const value = loginInput.value.trim();
    if (value.length < 3) {
        setFieldState(loginInput, loginHint, false, "Логин должен содержать минимум 3 символа");
        return false;
    }
    setFieldState(loginInput, loginHint, true);
    return true;
}

function validatePassword() {
    if (passwordInput.value.length < 6) {
        setFieldState(passwordInput, passwordHint, false, "Пароль должен содержать минимум 6 символов");
        return false;
    }
    setFieldState(passwordInput, passwordHint, true);
    return true;
}

function validateAgreement() {
    if (!agreementInput.checked) {
        setFieldState(agreementInput, agreementHint, false, "Необходимо согласие на обработку данных");
        return false;
    }
    setFieldState(agreementInput, agreementHint, true);
    return true;
}

loginInput.addEventListener("input", validateLogin);
passwordInput.addEventListener("input", validatePassword);
agreementInput.addEventListener("change", validateAgreement);

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isValid = validateLogin() & validatePassword() & validateAgreement();
    if (!isValid) {
        formStatus.textContent = "Исправьте ошибки в форме";
        formStatus.className = "form__status form__status_error";
        return;
    }

    const user = new User(loginInput.value.trim(), passwordInput.value, agreementInput.checked);
    user.print();

    try {
        const response = await fetch("http://localhost:8000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        formStatus.textContent = "Регистрация успешно выполнена";
        formStatus.className = "form__status form__status_success";
    } catch (error) {
        formStatus.textContent = `Ошибка отправки: ${error.message}`;
        formStatus.className = "form__status form__status_error";
    }
});