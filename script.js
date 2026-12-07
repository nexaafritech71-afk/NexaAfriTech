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
  
/* =====================================
   LIGHTBOX PHOTOS SERVICES NEXA AFRITECH
===================================== */

(function () {

    const path = window.location.pathname;

         const isHome =
        path.endsWith("/") || path.endsWith("/index.html");

    const isElectricite =
        path.endsWith("/electricite-batiment.html");

    const isFroid =
        path.endsWith("/froid industriel.html");

    const isClimatisation =
        path.endsWith("/climatisation.html");

    const isCourantFort =
        path.endsWith("/courant fort.html");

    const isCourantFaible =
        path.endsWith("/courant faible.html");

    const isGaz =
        path.endsWith("/cuisinière à gaz.html");

    if (
        !isHome &&
        !isElectricite &&
        !isFroid &&
        !isClimatisation &&
        !isCourantFort &&
        !isCourantFaible &&
        !isGaz
    ) return;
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

            <p class="nexa-lightbox-caption"></p>

        </div>
    `;

    document.body.appendChild(lightbox);

    const image = lightbox.querySelector(".nexa-lightbox-image");
    const caption = lightbox.querySelector(".nexa-lightbox-caption");

    const close = lightbox.querySelector(".nexa-lightbox-close");
    const prev = lightbox.querySelector(".nexa-lightbox-prev");
    const next = lightbox.querySelector(".nexa-lightbox-next");

    let photos = [];
    let currentIndex = 0;

    function showPhoto(index) {
        currentIndex = (index + photos.length) % photos.length;

        const photo = photos[currentIndex];

        image.src = photo.currentSrc || photo.src;
        image.alt = photo.alt || "Photo Nexa AfriTech";
        caption.textContent = image.alt;
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        image.src = "";
        document.body.style.overflow = "";
    }

    document.addEventListener("click", function (event) {

        const photo = event.target.closest(".service-photo");

        if (!photo) return;

        photos = Array.from(
            document.querySelectorAll(".service-photo")
        );

        currentIndex = photos.indexOf(photo);

        if (currentIndex < 0) return;

        showPhoto(currentIndex);

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";

    });

    close.addEventListener("click", closeLightbox);

    prev.addEventListener("click", function () {
        showPhoto(currentIndex - 1);
    });

    next.addEventListener("click", function () {
        showPhoto(currentIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            event.stopImmediatePropagation();
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            showPhoto(currentIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showPhoto(currentIndex - 1);
        }

    }, true);

})();
