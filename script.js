const signUpButton = document.getElementById("signUp");
const signInButton = document.getElementById("signIn");
const container = document.getElementById("container");
const signUpForm = document.querySelector(".sign-up-container form");
const signInForm = document.querySelector(".sign-in-container form");

if (signUpButton && signInButton && container) {
  signUpButton.addEventListener("click", (event) => {
    event.preventDefault();
    container.classList.add("right-panel-active");
  });

  signInButton.addEventListener("click", (event) => {
    event.preventDefault();
    container.classList.remove("right-panel-active");
  });
}

if (signUpForm && container) {
  signUpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    // After "sign up", return to sign-in panel.
    container.classList.remove("right-panel-active");
    if (signInForm) {
      signInForm.reset();
    }
  });
}
