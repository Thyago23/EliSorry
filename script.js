const card = document.getElementById('card');
const messagesContainer = document.getElementById('messages');
const bgHearts = document.getElementById('bg-hearts');

const frases = [
    "Te quiero un montonon ❤️", "Eres mi vida 🧸", "Me encantas❤️", 
    "Gracias por existir 🌹", "Me haces muy feliz 😊", "Preciosototota ✨",
    "Por siempre ", "Besos 💋", "Mi princesa 💖", "Eres única 👑"
];

// Generar corazones de fondo automáticamente
function createBackgroundHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-bg';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.animationDuration = Math.random() * 5 + 5 + 's';
    bgHearts.appendChild(heart);
    
    setTimeout(() => heart.remove(), 10000);
}

setInterval(createBackgroundHeart, 1000);

// Abrir regalo
card.addEventListener('click', () => {
    card.classList.toggle('open');

    if (card.classList.contains('open')) {
        // Lanzar ráfaga inicial
        for(let i=0; i<5; i++) {
            setTimeout(createFloatingItem, i * 300);
        }
        
        // Mantener flujo de mensajes
        const interval = setInterval(() => {
            if(!card.classList.contains('open')) clearInterval(interval);
            createFloatingItem();
        }, 800);
    }
});

function createFloatingItem() {
    const item = document.createElement('div');
    item.className = 'float-item';
    
    // Alternar entre frases y corazones
    const esCorazon = Math.random() > 0.6;
    item.innerText = esCorazon ? '❤️' : frases[Math.floor(Math.random() * frases.length)];
    
    // Posición desde el centro de la caja
    const startX = window.innerWidth / 2 - 50 + (Math.random() * 100);
    const startY = window.innerHeight / 2;
    
    item.style.left = `${startX}px`;
    item.style.top = `${startY}px`;
    
    messagesContainer.appendChild(item);
    setTimeout(() => item.remove(), 3000);
}