document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const planets = document.querySelectorAll('.planet');
    const loveMessage = document.getElementById('loveMessage');
    const messageText = document.getElementById('messageText');
    const closeMessageBtn = document.getElementById('closeMessage');
    const toggleAnimationBtn = document.getElementById('toggleAnimation');
    const showLoveMessageBtn = document.getElementById('showLoveMessage');
    const changeMusicBtn = document.getElementById('changeMusic');
    const speedControl = document.getElementById('speed');
    const speedValue = document.getElementById('speedValue');
    const backgroundMusic = document.getElementById('backgroundMusic');
    const orbits = document.querySelectorAll('.orbit');
    const comet = document.querySelector('.comet');
    const floatingHeartsContainer = document.querySelector('.floating-hearts');
    
    // Variables
    let isAnimating = true;
    let isMusicPlaying = false;
    let animationSpeed = 1;
    
    // Create more floating hearts
    createFloatingHearts();
    
    // Planet click event - show romantic message
    planets.forEach(planet => {
        planet.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            messageText.textContent = message;
            loveMessage.style.display = 'block';
            
            // Add a pulsing effect to the clicked planet
            this.style.boxShadow = '0 0 30px rgba(255, 107, 157, 0.9)';
            setTimeout(() => {
                this.style.boxShadow = '';
            }, 1000);
        });
    });
    
    // Close message button
    closeMessageBtn.addEventListener('click', function() {
        loveMessage.style.display = 'none';
    });
    
    // Toggle animation button
    toggleAnimationBtn.addEventListener('click', function() {
        isAnimating = !isAnimating;
        
        if (isAnimating) {
            // Resume animations
            orbits.forEach(orbit => {
                orbit.style.animationPlayState = 'running';
            });
            comet.style.animationPlayState = 'running';
            document.querySelectorAll('.planet-heart, .sun-heart, .comet-heart').forEach(el => {
                el.style.animationPlayState = 'running';
            });
            toggleAnimationBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Animation';
        } else {
            // Pause animations
            orbits.forEach(orbit => {
                orbit.style.animationPlayState = 'paused';
            });
            comet.style.animationPlayState = 'paused';
            document.querySelectorAll('.planet-heart, .sun-heart, .comet-heart').forEach(el => {
                el.style.animationPlayState = 'paused';
            });
            toggleAnimationBtn.innerHTML = '<i class="fas fa-play"></i> Resume Animation';
        }
    });
    
    // Show random love message button
    showLoveMessageBtn.addEventListener('click', function() {
        const messages = [
            "My liefde vir jou is so oneindig soos die heelal.",
            "Jy is die ster wat my donkerste nagte verhelder.",
            "Ons band is sterker as enige gravitasiekrag.",
            "Soos planete in 'n wentelbaan, draai my hart altyd terug na jou.",
            "Jy is my gunsteling melkweg om in verlore te raak.",
            "Elke oomblik saam met jou voel soos 'n supernova-ontploffing van vreugde.",
            "My liefde vir jou transendeer tyd en ruimte.",
            "Jy is die son in my sonnestelsel.",
            "Ons liefdesverhaal is in die sterre geskryf.",
            "Saam met jou is elke dag 'n pragtige kosmiese dans."
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        messageText.textContent = randomMessage;
        loveMessage.style.display = 'block';
        
        // Create a burst of hearts
        createHeartBurst();
    });
    
    // Music button
    changeMusicBtn.addEventListener('click', function() {
        if (isMusicPlaying) {
            backgroundMusic.pause();
            changeMusicBtn.innerHTML = '<i class="fas fa-music"></i> Play Music';
        } else {
            // Try to play music with user interaction
            backgroundMusic.play().then(() => {
                changeMusicBtn.innerHTML = '<i class="fas fa-volume-mute"></i> Pause Music';
            }).catch(error => {
                console.log("Audio play failed:", error);
                alert("Click anywhere on the page first to enable audio, then try again.");
            });
        }
        isMusicPlaying = !isMusicPlaying;
    });
    
    // Speed control
    speedControl.addEventListener('input', function() {
        animationSpeed = parseFloat(this.value);
        speedValue.textContent = `${animationSpeed.toFixed(1)}x`;
        
        // Update all animations with new speed
        updateAnimationSpeeds();
    });
    
    // Function to update animation speeds
    function updateAnimationSpeeds() {
        // Update orbit speeds
        const orbitElements = document.querySelectorAll('.orbit, .moon, .comet, .planet-heart, .sun-heart, .comet-heart');
        orbitElements.forEach(element => {
            const computedStyle = window.getComputedStyle(element);
            const animationName = computedStyle.animationName;
            
            if (animationName !== 'none') {
                // Get current animation duration
                let duration = parseFloat(computedStyle.animationDuration);
                
                // Apply speed multiplier (inverse relationship)
                element.style.animationDuration = `${duration / animationSpeed}s`;
            }
        });
    }
    
    // Function to create floating hearts
    function createFloatingHearts() {
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤';
            
            // Random properties
            const size = Math.random() * 15 + 10;
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 10 + 15;
            const color = `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 100)}, ${Math.floor(Math.random() * 100 + 155)}, ${Math.random() * 0.5 + 0.3})`;
            
            // Apply styles
            heart.style.position = 'absolute';
            heart.style.fontSize = `${size}px`;
            heart.style.color = color;
            heart.style.left = `${startX}%`;
            heart.style.top = `${startY}%`;
            heart.style.animation = `floatAround ${duration}s infinite linear`;
            heart.style.animationDelay = `${delay}s`;
            heart.style.zIndex = '1';
            
            floatingHeartsContainer.appendChild(heart);
        }
    }
    
    // Function to create a heart burst animation
    function createHeartBurst() {
        const sun = document.getElementById('sun');
        const burstContainer = document.createElement('div');
        burstContainer.style.position = 'absolute';
        burstContainer.style.top = '50%';
        burstContainer.style.left = '50%';
        burstContainer.style.transform = 'translate(-50%, -50%)';
        burstContainer.style.zIndex = '100';
        burstContainer.style.pointerEvents = 'none';
        
        document.querySelector('.solar-system').appendChild(burstContainer);
        
        // Create 12 hearts in a circle
        for (let i = 0; i < 12; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤';
            heart.style.position = 'absolute';
            heart.style.color = '#ff4757';
            heart.style.fontSize = '24px';
            
            // Calculate position in a circle
            const angle = (i / 12) * 2 * Math.PI;
            const radius = 100;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            heart.style.left = '0px';
            heart.style.top = '0px';
            
            burstContainer.appendChild(heart);
            
            // Animate the heart
            const animation = heart.animate([
                { transform: `translate(0, 0) scale(1)`, opacity: 1 },
                { transform: `translate(${x}px, ${y}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            });
            
            // Remove heart after animation
            animation.onfinish = () => {
                heart.remove();
            };
        }
        
        // Remove container after animation
        setTimeout(() => {
            burstContainer.remove();
        }, 1500);
    }
    
    // Add click anywhere to enable audio (required by browser autoplay policies)
    document.addEventListener('click', function() {
        // This empty event listener just enables audio context on first user interaction
    }, { once: true });
    
    // Initialize with default animation speeds
    updateAnimationSpeeds();
    
    // Display initial instructions
    messageText.textContent = "Click on any planet to see a romantic message!";
    setTimeout(() => {
        loveMessage.style.display = 'block';
    }, 1000);
});