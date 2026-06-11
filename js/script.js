"use strict";

const signUpXX6 = ( () => {

  const monkey = document.querySelector(".monkey");
  const createAccount = document.querySelector(".confirmation button");
  const pwdInput = document.querySelectorAll("input[id*='pwd']");
  const password = document.querySelector("#pwd");
  const confirmPwd = document.querySelector("#confirm_pwd");
  const pwdCriteria = [...document.querySelectorAll(".form li")];
  const info = document.querySelector(".info");
  const infoText = document.querySelector(".info-text");

  const pwdConfirmed = () => confirmPwd.value === password.value;
  const criteriaFullfilled = () => pwdCriteria.every( crit => crit.classList.contains("okay"));

  info.addEventListener("pointerenter", () => infoText.classList.add("open"));
  infoText.addEventListener("pointerleave", () => infoText.classList.remove("open"));

  confirmPwd.addEventListener("input", () => pwdConfirmed() ?
    confirmPwd.setCustomValidity("") :
    confirmPwd.setCustomValidity("Passwords do not match!"));

  password.addEventListener("input", () => {
    password.value.length >= password.minLength ?
      pwdCriteria[0].classList.add("okay") :
      pwdCriteria[0].classList.remove("okay");
    /[A-Z]/.test(password.value) ?
      pwdCriteria[1].classList.add("okay") :
      pwdCriteria[1].classList.remove("okay");
    /\W/.test(password.value) ?
      pwdCriteria[2].classList.add("okay") :
      pwdCriteria[2].classList.remove("okay");
    /[0-9]/.test(password.value) ?
      pwdCriteria[3].classList.add("okay") :
      pwdCriteria[3].classList.remove("okay");
    criteriaFullfilled() ?
      password.setCustomValidity("") :
      password.setCustomValidity("Meet the requirements listed on the right!");
  });

  monkey.addEventListener("click", () => {
    monkey.classList.toggle("show");
    if (monkey.classList.contains("show")) {
      monkey.textContent = "\u{1F435}";
      pwdInput.forEach( inp => inp.setAttribute("type", "text"));
    } else {
      monkey.textContent = "\u{1F648}";
      pwdInput.forEach( inp => inp.setAttribute("type", "password"));
    }
  });

})();
