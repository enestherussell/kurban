document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('candy-container');
    const confettiContainer = document.getElementById('confetti-container');
    let isRevealed = false;

    container.addEventListener('click', () => {
        if (!isRevealed) {
            isRevealed = true;
            container.classList.add('revealed');
            createConfetti();
            
            // Add a slight pop effect to text when candy is revealed
            const text = document.querySelector('.highlight');
            text.style.transform = 'scale(1.1)';
            text.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            setTimeout(() => {
                text.style.transform = 'scale(1)';
            }, 300);
        }
    });

    function createConfetti() {
        const colors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Randomize properties
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = (Math.random() * 200) - 50 + 'px'; // Spread across the container
            const top = (Math.random() * 200) - 50 + 'px';
            const size = Math.random() * 8 + 4 + 'px';
            const duration = Math.random() * 1 + 1 + 's';
            const delay = Math.random() * 0.2 + 's';
            
            confetti.style.backgroundColor = color;
            confetti.style.left = left;
            confetti.style.top = top;
            confetti.style.width = size;
            confetti.style.height = size;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            
            // Animation
            confetti.style.animation = `float ${duration} ease-out ${delay} forwards`;
            
            confettiContainer.appendChild(confetti);

            // Clean up
            setTimeout(() => {
                confetti.remove();
            }, 2000);
        }
    }

    // Global click listener for fireworks
    document.addEventListener('click', (e) => {
        // Prevent firework if clicking directly on the candy initially to not mix too much, or just let it mix
        createFirework(e.clientX, e.clientY);
    });

    function createFirework(x, y) {
        const particleCount = 15; // A good amount for a scatter effect
        
        const candySVG = `
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:100%;">
                <path d="M20,50 L5,35 L5,65 Z" fill="#ff4d6d" />
                <path d="M80,50 L95,35 L95,65 Z" fill="#ff4d6d" />
                <circle cx="50" cy="50" r="30" fill="#ffb3c1" />
                <path d="M35,50 A15,15 0 0,1 65,50 A15,15 0 0,0 80,50" fill="none" stroke="#ff4d6d" stroke-width="6" stroke-linecap="round" />
                <path d="M20,50 A15,15 0 0,1 50,50 A15,15 0 0,0 65,50" fill="none" stroke="#ff4d6d" stroke-width="6" stroke-linecap="round" />
            </svg>
        `;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('firework-particle');
            
            // Scatter horizontal distance - made it more clustered
            const spreadDistance = window.innerWidth * 0.5; 
            const tx = (Math.random() - 0.5) * spreadDistance; 
            
            // Arc trajectory: goes up then falls down
            const tyPeak = Math.random() * 250 + 150; // Goes up diagonally
            const tyEnd = Math.random() * 500 + 200; // Falls down
            
            const size = Math.random() * 40 + 40 + 'px'; // 40px to 80px
            const durationMs = Math.random() * 2000 + 3000; // 3s to 5s (even slower)
            const duration = durationMs / 1000 + 's';
            
            // Random rotation for the flying candy
            const rotMid = Math.random() * 360 - 180 + 'deg';
            const rotFinal = Math.random() * 1080 - 540 + 'deg'; 
            
            particle.innerHTML = candySVG;
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = size;
            particle.style.height = size;
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty-peak', tyPeak + 'px');
            particle.style.setProperty('--ty-end', tyEnd + 'px');
            particle.style.setProperty('--rot-mid', rotMid);
            particle.style.setProperty('--rot', rotFinal);
            particle.style.setProperty('--duration', duration);
            
            document.body.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, durationMs);
        }
    }
});
