function verif() {
    let email = document.getElementById("email");
    let usersName = document.getElementById("name");
    let message = document.getElementById("text");

    // Initialisation des bordures
    email.style.border = "";
    usersName.style.border = "";
    message.style.border = "";

    // Vérification des champs vides
    if (email.value === "" || usersName.value === "" || message.value === "") {
        if (email.value === "") email.style.border = "2px solid red";
        if (usersName.value === "") usersName.style.border = "2px solid red";
        if (message.value === "") message.style.border = "2px solid red";

        alert("veuillez remplir tous les champs.");
        return false;
    }

    // Vérification de email
    if (!email.value.includes("@") || !email.value.includes(".")) {
        email.style.border = "2px solid red";
        alert("Adresse e-mail invalide.");
        return false;
    }

    // Vérification message plus de 150 caractères
    if (message.value.length < 150) {
        message.style.border = "2px solid red";
        alert("Votre message doit contenir au moins 150 caractères.");
        return false;
    }

    return true; // OK
}