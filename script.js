// ==========================================
// GENIE CIVIL - FORMULAIRE
// EMAILJS + QR CODE
// ==========================================


// 1. CONFIGURATION EMAILJS

emailjs.init("xhzYZTyMQ8OHZf4x1");

const EMAILJS_SERVICE_ID = "service_ziinfmm";
const EMAILJS_TEMPLATE_ID = "template_wabkrkr";


// 2. ELEMENTS HTML

const formulaire = document.getElementById("Formulaire");

const nom = document.getElementById("nom");
const annee = document.getElementById("annee");
const email = document.getElementById("email");

const boutonValid = document.getElementById("boutton-valid");
const message = document.getElementById("message");


// 3. GENERATION DU QR CODE

function genererQRCode(participant) {

    const contenu = JSON.stringify({
        nom: participant.nom,
        annee: participant.annee,
        email: participant.email
    });

    const donnees = encodeURIComponent(contenu);

    return `https://api.qrserver.com/v1/create-qr-code/?size=500x500&format=png&qzone=2&data=${donnees}`;
}


// 4. AFFICHAGE DES MESSAGES

function afficherMessage(texte, type) {

    message.textContent = texte;

    message.className = `message ${type}`;

    message.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


// 5. GESTION DU BOUTON

function changerEtatBouton(envoi) {

    boutonValid.disabled = envoi;

    if (envoi) {

        boutonValid.innerHTML = `
            <span>ENVOI EN COURS...</span>
            <i class="bi bi-arrow-repeat"></i>
        `;

    } else {

        boutonValid.innerHTML = `
            <span>VALIDER MON INSCRIPTION</span>
            <i class="bi bi-arrow-right-circle-fill"></i>
        `;

    }

}


// 6. SOUMISSION DU FORMULAIRE

formulaire.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Validation HTML

    if (!formulaire.checkValidity()) {

        formulaire.reportValidity();

        return;

    }

    // Récupération des données

    const participant = {

        nom: nom.value.trim(),

        annee: annee.value,

        email: email.value.trim().toLowerCase()

    };


    // Vérification supplémentaire

    if (participant.nom.length < 3) {

        afficherMessage(
            "Veuillez saisir un nom et des prénoms valides.",
            "error"
        );

        return;

    }


    // Désactivation du bouton

    changerEtatBouton(true);

    afficherMessage(
        "Préparation de ton inscription...",
        "success"
    );


    try {

        // Génération du QR Code

        const qrCode = genererQRCode(participant);


        // Paramètres EmailJS

        const parametres = {

            nom: participant.nom,

            annee: participant.annee,

            email: participant.email,

            qr_code: qrCode

        };


        // Envoi de l'email

        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            parametres
        );


        // Confirmation

        afficherMessage(
            `Félicitations ${participant.nom} ! Ton inscription a été confirmée. Ton QR Code personnel vient d'être envoyé à ton adresse e-mail. Pense à vérifier ta boîte de réception.`,
            "success"
        );


        // Réinitialisation du formulaire

        formulaire.reset();


    } catch (erreur) {

        console.error("Erreur EmailJS :", erreur);

        afficherMessage(
            `Une erreur est survenue lors de l'inscription. ${
                erreur.text || erreur.message || "Veuillez réessayer."
            }`,
            "error"
        );

    } finally {

        // Réactivation du bouton

        changerEtatBouton(false);

    }

});