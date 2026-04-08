function showMessage() {
    alert("Hello! Thanks for visiting my portfolio 😊");
}

function submitForm(event) {
    event.preventDefault();
    document.getElementById("formMessage").innerText =
        "Message sent successfully!";
}