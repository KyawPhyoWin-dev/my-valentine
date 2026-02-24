document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const envelopeContainer = document.getElementById('envelope-container');
    const letterContainer = document.getElementById('letter-container');
    const questionText = document.getElementById('question-text');
    const catImg = document.getElementById('cat-img');
    const buttonsContainer = document.getElementById('buttons-container');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const resultContainer = document.getElementById('result-container');

    // Step 1: Click Envelope
    envelopeContainer.addEventListener('click', () => {
        envelopeContainer.classList.add('hidden');
        letterContainer.classList.remove('hidden');
    });

    // Step 2: "No" Button Runs Away
    const moveButton = () => {
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // Ensure button stays within view
        const randomX = Math.random() * (windowWidth - btnWidth - 50);
        const randomY = Math.random() * (windowHeight - btnHeight - 50);

        // Apply absolute positioning to move freely
        noBtn.style.position = 'fixed'; // Use fixed to move relative to viewport
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    };

    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click on touch devices
        moveButton();
    });
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton(); // Just in case they manage to click it
    });

    // Step 3: "Yes" Button Click
    yesBtn.addEventListener('click', () => {
        // Hide buttons
        buttonsContainer.classList.add('hidden');
        
        // Change text
        questionText.textContent = "I knew it 💗";
        
        // Change image to celebration cat
        catImg.src = "image/cat_dance.gif";
        
        // Or show the result container if separate
        // resultContainer.classList.remove('hidden'); 
        
        // Add celebration effect (optional confetti could be added here)
        createHearts();
    });

    // Optional: Floating hearts effect on success
    function createHearts() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '100vh';
            heart.style.fontSize = Math.random() * 20 + 20 + 'px';
            heart.style.animation = 'floatUp 4s linear';
            heart.style.zIndex = '1000';
            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, 300);

        // Add keyframes for floatUp
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes floatUp {
                to {
                    transform: translateY(-120vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});
