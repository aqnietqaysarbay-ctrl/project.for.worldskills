let emailInput = document.querySelector(".page7 input");
let arrowBtn = document.querySelector(".page7 img");

arrowBtn.addEventListener("click", function () {
  let email = emailInput.value;

  if (email === "") {
    alert("Please enter your email!");
  } else if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email!");
  } else {
    alert("Thank you! Akniyet will contact you 😊");
    emailInput.value = "";
  }
});

emailInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    arrowBtn.click();
  }
});


