document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.querySelector('.envelope-wrapper');
    const letterContentDiv = document.querySelector('.letter-content');
    const loveLetterText = document.getElementById('love-letter-text');
    const cursor = document.getElementById('cursor');
    const glitterContainer = document.getElementById('glitter-container');

    const message = "My Love,I’ve been thinking about you a lot lately, and I just wanted to tell you how much you mean to me. With all my love,\n[Joel]";

    const typingSpeed = 50; // milliseconds per character
    let charIndex = 0;

    function typeLetter() {
        if (charIndex < message.length) {
            if (message.charAt(charIndex) === '\n') {
                loveLetterText.innerHTML += '<br><br>';
            } else {
                loveLetterText.innerHTML += message.charAt(charIndex);
            }
            charIndex++;
            setTimeout(typeLetter, typingSpeed);
        } else {
            // Once typing is complete, hide the cursor
            cursor.style.display = 'none';
        }
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        // Position hearts around the envelope's top edge
        const startX = envelope.offsetLeft + (envelope.offsetWidth / 2);
        const startY = envelope.offsetTop - 10;
        heart.style.left = `${startX}px`;
        heart.style.top = `${startY}px`;

        // Generate random animation values for a more natural effect
        const endX = (Math.random() - 0.5) * window.innerWidth;
        const endY = -window.innerHeight;
        const rotateDeg = Math.random() * 720 - 360; // Random rotation

        heart.style.setProperty('--endX', `${endX}px`);
        heart.style.setProperty('--endY', `${endY}px`);
        heart.style.setProperty('--rotateDeg', `${rotateDeg}deg`);

        document.body.appendChild(heart);

        // Remove the heart from the DOM after its animation completes
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }

    function createGlitter() {
        const glitter = document.createElement('div');
        glitter.classList.add('glitter');

        const startX = Math.random() * window.innerWidth;
        glitter.style.left = `${startX}px`;
        
        glitterContainer.appendChild(glitter);

        glitter.addEventListener('animationend', () => {
            glitter.remove();
        });
    }
    
    envelope.addEventListener('click', () => {
        // Only run if the envelope isn't open yet
        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');
            // Animate the letter's content and hearts after a delay
            setTimeout(() => {
                letterContentDiv.style.opacity = '1';
                typeLetter();

                for (let i = 0; i < 30; i++) {
                    setTimeout(createHeart, Math.random() * 2000);
                }

                // Sprinkle some glitter!
                for (let i = 0; i < 50; i++) {
                    setTimeout(createGlitter, i * 100);
                }
            }, 1000); // This delay matches the CSS transition time
        }
    });

    // We'll use a click event instead of hover for a more deliberate action.
    // However, the flap opening remains on hover for a hint of interactivity.
});