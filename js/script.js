// Greeting Message
function showGreeting() {

    const hour = new Date().getHours();

    let greeting = "";

    if (hour < 12) {
        greeting = "Good Morning! Welcome to my JavaScript skills page.";
    }
    else if (hour < 18) {
        greeting = "Good Afternoon! Welcome to my JavaScript skills page.";
    }
    else {
        greeting = "Good Evening! Welcome to my JavaScript skills page.";
    }

    const greetingElement = document.getElementById("greeting");

    if (greetingElement) {
        greetingElement.innerHTML = greeting;
    }
}

// Alert Example
function showMessage() {
    alert("JavaScript makes websites interactive!");
}

// Change Text Example
function changeText() {

    const textElement = document.getElementById("demoText");

    if (textElement) {
        textElement.innerHTML =
            "The text was changed using JavaScript. This shows DOM manipulation.";
    }
}

// Date and Time Example
function showDateTime() {

    const dateElement = document.getElementById("dateTime");

    if (dateElement) {
        dateElement.innerHTML =
            new Date().toLocaleString();
    }
}

// Newsletter Validation
function validateForm() {

    let firstName =
        document.getElementById("firstname").value.trim();

    let lastName =
        document.getElementById("lastname").value.trim();

    let email =
        document.getElementById("email").value.trim();

    let ageGroup =
        document.querySelector('input[name="age"]:checked');

    let interests =
        document.querySelectorAll('input[name="interest"]:checked');

    if (firstName === "") {
        alert("Please enter your First Name.");
        return false;
    }

    if (lastName === "") {
        alert("Please enter your Last Name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your Email Address.");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid Email Address.");
        return false;
    }

    if (ageGroup === null) {
        alert("Please select an Age Group.");
        return false;
    }

    if (interests.length === 0) {
        alert("Please select at least one Area of Interest.");
        return false;
    }

    alert(
        "Newsletter Signup Successful!\n\n" +
        "Name: " + firstName + " " + lastName + "\n" +
        "Email: " + email
    );

    return true;
}

// Run when page loads
window.onload = function () {

    showGreeting();

    if (document.title === "Newsletter Signup") {
        alert("Welcome to the NovaMind AI Newsletter Signup");
    }

};