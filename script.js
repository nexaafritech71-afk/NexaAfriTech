 const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

menuToggle.addEventListener("click", function () {  
    const isOpen = navLinks.classList.toggle("show");  
    menuToggle.setAttribute("aria-expanded", String(isOpen));  
});  

const links = navLinks.querySelectorAll("a");  

links.forEach(function (link) {  
    link.addEventListener("click", function () {  
        navLinks.classList.remove("show");  
        menuToggle.setAttribute("aria-expanded", "false");  
    });  
});

}
function ouvrirProjet(projet) {
const popup = document.getElementById("popup-projet");
const image = document.getElementById("image-projet");

if (projet === "electricite") {  
    image.src = "electricite.webp";  
}  

if (projet === "froid") {  
    image.src = "froid.webp";  
}  

if (projet === "climatisation") {  
    image.src = "climatisation.webp";  
}  

popup.hidden = false;  
popup.style.display = "flex";

}
function ouvrirProjet(projet) {

    const popup = document.getElementById("popup-projet");
    const image = document.getElementById("image-projet");

    if (projet === "electricite") {
        image.src = "electricite.webp";
    }

    if (projet === "froid") {
        image.src = "froid.webp";
    }

    if (projet === "climatisation") {
        image.src = "climatisation.webp";
    }

    if (projet === "electricite2") {
        image.src = "electricite2.webp";
    }

    if (projet === "froid2") {
        image.src = "Froid2.webp";
    }

    if (projet === "climatisation2") {
        image.src = "climatisation2.webp";
    }

    if (projet === "cuisine-gaz") {
        image.src = "cuisine-gaz.webp";
    }

 
// CUISINIERE A GAZ
if (projet === "cuisiniere-gaz.webp") {
    image.src = "cuisiniere-gaz.webp";
}

// COURANT FORT - ECLAIRAGE
if (projet === "courant forta4.webp") {
    image.src = "courant forta4.webp";
}
 

    if (projet === "entretien-cuisiniere-gaz") {
        image.src = "entretien-cuisiniere-gaz.webp";
    }

 if (projet === "courant-fort") {
    image.src = "courant-fort.webp";
}

 if (projet === "courant-fort-2") {
    image.src = "courant-fort-2.webp";
 }

if (projet === "courant-faible") {
    image.src = "courant-faible.webp";
}

    popup.hidden = false;
    popup.style.display = "flex";

}


function fermerProjet() {

    const popup = document.getElementById("popup-projet");

    popup.style.display = "none";
    popup.hidden = true;

}


/* Fermeture avec la touche Échap */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        fermerProjet();
    }

});


/* Fermeture en cliquant sur l'arrière-plan */

const popupProjet = document.getElementById("popup-projet");

if (popupProjet) {

    popupProjet.addEventListener("click", function (event) {

        if (event.target === popupProjet) {
            fermerProjet();
        }

    });

}


/* ==========================================
   LIGHTBOX INTELLIGENT - NEXA AFRITECH
   PHOTOS + TITRES + DESCRIPTIONS DES SERVICES
========================================== */

(function () {

    // Vérifier la présence des photos de services
    if (!document.querySelector(".service-photo")) return;

    // Création du LIGHTBOX
    const lightbox = document.createElement("div");
    lightbox.className = "nexa-lightbox";

    lightbox.innerHTML = `
        <div class="nexa-lightbox-content">

            <button class="nexa-lightbox-close"
                aria-label="Fermer">&times;</button>

            <button class="nexa-lightbox-prev"
                aria-label="Photo précédente">&#10094;</button>

            <img class="nexa-lightbox-image" src="" alt="">

            <button class="nexa-lightbox-next"
                aria-label="Photo suivante">&#10095;</button>

            <div class="nexa-lightbox-details">

                <h2 class="nexa-lightbox-title"></h2>

                <div class="nexa-lightbox-line"></div>

                <p class="nexa-lightbox-description"></p>

            </div>

        </div>
    `;

    document.body.appendChild(lightbox);

    // Récupération des éléments
    const image = lightbox.querySelector(".nexa-lightbox-image");
    const title = lightbox.querySelector(".nexa-lightbox-title");
    const description = lightbox.querySelector(".nexa-lightbox-description");

    const close = lightbox.querySelector(".nexa-lightbox-close");
    const prev = lightbox.querySelector(".nexa-lightbox-prev");
    const next = lightbox.querySelector(".nexa-lightbox-next");

    let photos = [];
    let currentIndex = 0;

    // Afficher une photo et ses informations
    function showPhoto(index) {

        currentIndex = (index + photos.length) % photos.length;

        const photo = photos[currentIndex];

        const card = photo.closest(".service-card");

        const serviceTitle = card
            ? card.querySelector("h3")
            : null;

        const serviceDescription = card
            ? card.querySelector("p")
            : null;

        image.src = photo.currentSrc || photo.src;

        image.alt = photo.alt || "Photo Nexa AfriTech";

        title.textContent = serviceTitle
            ? serviceTitle.textContent.trim()
            : "Nos réalisations";

        description.textContent = serviceDescription
            ? serviceDescription.textContent.trim()
            : photo.alt || "Découvrez nos services Nexa AfriTech.";

    }

    // Ouvrir le LIGHTBOX
    function openLightbox(photo) {

        photos = Array.from(
            document.querySelectorAll(".service-photo")
        );

        currentIndex = photos.indexOf(photo);

        if (currentIndex < 0 || photos.length === 0) return;

        showPhoto(currentIndex);

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";
    }

    // Fermer le LIGHTBOX
    function closeLightbox() {

        lightbox.classList.remove("active");

        image.src = "";

        document.body.style.overflow = "";

    }

    // Clic sur les photos
    document.addEventListener("click", function (event) {

        const photo = event.target.closest(".service-photo");

        if (!photo) return;

        openLightbox(photo);

    });

    // Bouton fermer
    close.addEventListener("click", closeLightbox);

    // Photo précédente
    prev.addEventListener("click", function () {

        showPhoto(currentIndex - 1);

    });

    // Photo suivante
    next.addEventListener("click", function () {

        showPhoto(currentIndex + 1);

    });

    // Fermer en cliquant sur le fond
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

    // Commandes clavier
    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowRight") {

            showPhoto(currentIndex + 1);

        }

        if (event.key === "ArrowLeft") {

            showPhoto(currentIndex - 1);

        }

    });

})();
     
     
