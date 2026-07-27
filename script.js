
// Welcome Message (Home Page)


const welcomeMessage = document.getElementById("welcomeMessage");

if (welcomeMessage) {
    let userName = prompt("Please enter your name:");

    if (userName !== null && userName.trim() !== "") {
        welcomeMessage.textContent = "Welcome to E-Library Hub, " + userName + "!";
    } else {
        welcomeMessage.textContent = "Welcome to E-Library Hub!";
    }
}


// Show / Hide Additional Information

const infoBtn = document.getElementById("infoBtn");
const extraInfo = document.getElementById("extraInfo");

if (infoBtn && extraInfo) {

    infoBtn.addEventListener("click", function () {

        if (extraInfo.style.display === "none" || extraInfo.style.display === "") {

            extraInfo.style.display = "block";
            infoBtn.textContent = "Hide Information";

        } else {

            extraInfo.style.display = "none";
            infoBtn.textContent = "Show More";

        }

    });

}


// Change Card Colour


const colorBtn = document.getElementsByClassName("colorBtn")[0];

if (colorBtn) {

    colorBtn.addEventListener("click", function () {

        const card = document.querySelector(".card");

        if (!card) return;

        if (card.style.backgroundColor === "lightblue") {

            card.style.backgroundColor = "";
            card.style.color = "";

        } else {

            card.style.backgroundColor = "lightblue";
            card.style.color = "#000";

        }

    });

}


// Registration Form Validation


const form = document.getElementById("registrationForm");

if (form) {

    form.addEventListener("submit", function (event) {

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const dob = document.getElementById("dob").value;
        const phone = document.getElementById("phone").value.trim();
        const genre = document.getElementById("genre").value;
        const gender = document.querySelector('input[name="gender"]:checked');

        const errorMessage = document.getElementById("errorMessage");

        errorMessage.textContent = "";

        if (fullname === "") {
            event.preventDefault();
            errorMessage.textContent = "Please enter your full name.";
            errorMessage.style.color = "red";
            return;
        }

        if (email === "") {
            event.preventDefault();
            errorMessage.textContent = "Please enter your email address.";
            errorMessage.style.color = "red";
            return;
        }

        if (password === "") {
            event.preventDefault();
            errorMessage.textContent = "Please enter your password.";
            errorMessage.style.color = "red";
            return;
        }

        if (dob === "") {
            event.preventDefault();
            errorMessage.textContent = "Please select your date of birth.";
            errorMessage.style.color = "red";
            return;
        }

        if (phone === "") {
            event.preventDefault();
            errorMessage.textContent = "Please enter your phone number.";
            errorMessage.style.color = "red";
            return;
        }

        if (!gender) {
            event.preventDefault();
            errorMessage.textContent = "Please select your gender.";
            errorMessage.style.color = "red";
            return;
        }

        if (genre === "") {
            event.preventDefault();
            errorMessage.textContent = "Please select your favourite genre.";
            errorMessage.style.color = "red";
            return;
        }

        alert("Registration Successful! Thank you for joining E-Library Hub.");

    });

}


// Gallery Card Selection

const cards = document.querySelectorAll(".flip-card");

cards.forEach(function (card) {

    card.addEventListener("click", function () {

        cards.forEach(function (item) {
            item.style.border = "none";
            item.style.transform = "scale(1)";
        });

        card.style.border = "4px solid crimson";
        card.style.transform = "scale(1.05)";

    });

});


// Contact Page Button

const contactCard = document.querySelector(".card");

if (contactCard && document.title.includes("Contact")) {

    const button = document.createElement("button");

    button.textContent = "Need Help?";

    contactCard.appendChild(document.createElement("br"));
    contactCard.appendChild(button);

    button.addEventListener("click", function () {

        alert("Our support team will respond during working hours. Thank you for contacting E-Library Hub.");

    });

}