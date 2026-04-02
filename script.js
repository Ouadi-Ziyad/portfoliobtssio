document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Effet de Reveal au Scroll ---
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- 2. Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // --- 3. Effet Machine à écrire (Typing Effect) ---
    const typingElement = document.querySelector('.hero h2 .highlight');
    if (typingElement) {
        const textToType = "BTS SIO SLAM";
        typingElement.textContent = ""; 
        let i = 0;
        function typeWriter() {
            if (i < textToType.length) {
                typingElement.textContent += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, Math.random() * 100 + 50);
            }
        }
        setTimeout(typeWriter, 1000);
    }

    // --- 4. Animation Matrix (Pluie de code) ---
    const canvas = document.getElementById('canvas-matrix');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const letters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*<>{}[]/\\';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);
        
        function drawMatrix() {
            ctx.fillStyle = 'rgba(10, 14, 23, 0.05)'; 
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#0ea5e9'; 
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = letters.charAt(Math.floor(Math.random() * letters.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
        }
        setInterval(drawMatrix, 50);
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // --- 5. Custom Cursor (Cyber Mouse) ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 250, fill: "forwards" });
        });

        // Ajouter btn-expand à la liste pour le hover du curseur
        const hoverElements = document.querySelectorAll('a, button, .btn, .close-modal, .btn-expand');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
        });
    }

    // --- 6. Effet Carte 3D (Tilt Effect) ---
    const tiltCards = document.querySelectorAll('[data-tilt]');
    if (window.innerWidth > 768) { 
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; 
                const y = e.clientY - rect.top;  
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; 
                const rotateY = ((x - centerX) / centerX) * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            });
        });
    }
});

// --- 7. Gestion des Modales (IA et Plein Écran) ---

// Ouvrir la modale principale
window.openModal = function(modalId) {
    document.getElementById(modalId).style.display = "block";
    document.body.style.overflow = "hidden"; // Bloque le défilement
}

// Fermer la modale principale
window.closeModal = function(modalId) {
    document.getElementById(modalId).style.display = "none";
    document.body.style.overflow = "auto"; // Réactive le défilement
}

// Ouvrir la modale plein écran pour une image
window.openFullscreen = function(imgSrc) {
    document.getElementById('fullscreen-img').src = imgSrc;
    document.getElementById('fullscreen-modal').style.display = "flex";
}

// Fermer la modale plein écran
window.closeFullscreen = function() {
    document.getElementById('fullscreen-modal').style.display = "none";
}

// Gérer les clics en dehors des modales pour les fermer
window.onclick = function(event) {
    const modalIA = document.getElementById('modal-ia');
    const modalFS = document.getElementById('fullscreen-modal');
    
    // Si on clique sur le fond noir du plein écran
    if (event.target == modalFS) {
        modalFS.style.display = "none";
    } 
    // Si on clique sur le fond noir de la modale IA
    else if (event.target == modalIA) {
        modalIA.style.display = "none";
        document.body.style.overflow = "auto";
    }
}