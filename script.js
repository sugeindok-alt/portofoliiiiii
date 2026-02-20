
window.onload = function() {
    const greetingElement = document.getElementById("greeting");
    
   
    if (greetingElement) {
        const hour = new Date().getHours();
        
        if (hour < 10) {
            greetingElement.innerText = "God morgon! Velkommen til porteføljen min.";
        } else if (hour < 18) {
            greetingElement.innerText = "God dag! Velkommen til porteføljen min.";
        } else {
            greetingElement.innerText = "God kveld! Velkommen til porteføljen min.";
        }
    }
};


const themeToggleBtn = document.getElementById("theme-toggle");

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        
        if (document.body.classList.contains("dark-mode")) {
            themeToggleBtn.innerText = "Bytt til lyst tema";
        } else {
            themeToggleBtn.innerText = "Bytt til mørkt tema";
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("enlarged-img");
    const closeBtn = document.querySelector(".close-modal");
    const galleryImages = document.querySelectorAll(".gallery-img");

   
    if (modal && galleryImages.length > 0) {
        
        galleryImages.forEach(img => {
            img.onclick = function() {
                modal.style.display = "block"; 
                modalImg.src = this.src; 
            }
        });

       
        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.style.display = "none";
            }
        }

       
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
});
// --- 🐇 EASTER EGG: MATRIX-KODE ---
let secretCode = "matrix"; // Ordet du må skrive
let inputSequence = "";

window.addEventListener("keydown", function(e) {
    // Legg til bokstaven som vart trykt på i sekvensen
    inputSequence += e.key.toLowerCase();
    
    // Kuttar sekvensen slik at den aldri er lengre enn sjølve kodeordet
    if (inputSequence.length > secretCode.length) {
        inputSequence = inputSequence.slice(1);
    }
    
    // Sjekkar om du har skrive "matrix"
    if (inputSequence === secretCode) {
        document.body.classList.toggle("matrix-mode");
        inputSequence = ""; // Nullstill så du kan skrive det igjen for å slå av
        
        // Viser ein liten Matrix-beskjed første gongen
        if(document.body.classList.contains("matrix-mode")) {
            alert("Wake up, Neo... 🐇");
        }
    }
});
// --- 📜 SCROLL-ANIMASJON ---
document.addEventListener("DOMContentLoaded", function() {
    // Lagar ein "observatør" som følgjer med på skjermen
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // Viss elementet kjem inn på skjermen...
            if (entry.isIntersecting) {
                // ...legg vi til klassen som gjer det synleg
                entry.target.classList.add("show-scroll");
            }
        });
    }, { 
        threshold: 0.1 // Animasjonen startar når 10% av elementet er synleg
    });

    // Finn alle element som har klassen "hidden-scroll" og ber observatøren følgje med på dei
    const hiddenElements = document.querySelectorAll(".hidden-scroll");
    hiddenElements.forEach((el) => observer.observe(el));
});