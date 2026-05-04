document.addEventListener('DOMContentLoaded', () => {
    // --- Petal Animation ---
    const petalsContainer = document.getElementById('petals-container');
    const petalCount = 20;

    for (let i = 0; i < petalCount; i++) {
        createPetal();
    }

    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize properties
        const size = Math.random() * 25 + 15; // 15px to 40px
        const left = Math.random() * 100; // 0% to 100%
        const animationDuration = Math.random() * 4 + 3; // 3s to 7s
        const animationDelay = Math.random() * 5; // 0s to 5s

        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${left}%`;
        petal.style.animationDuration = `${animationDuration}s`;
        petal.style.animationDelay = `${animationDelay}s`;

        petalsContainer.appendChild(petal);
    }

    // --- Page 1 Interactions ---
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const entryPage = document.getElementById('entry-page');
    const songPage = document.getElementById('song-page');

    let noClickCount = 0;
    let yesScale = 1;

    // Cute texts for NO button
    const noTexts = [
        "Are you sure? 🥺", 
        "Think again! 💜", 
        "Please? 🌸", 
        "Wrong answer! 😤", 
        "Click YES! 💜"
    ];

    btnNo.addEventListener('click', (e) => {
        noClickCount++;
        
        // Grow YES button gently, but cap it on mobile
        const isMobile = window.innerWidth < 600;
        const increment = isMobile ? 0.15 : 0.35;
        const maxScale = isMobile ? 1.4 : 2.5;
        
        yesScale += increment;
        if (yesScale > maxScale) yesScale = maxScale;
        
        btnYes.style.transform = `scale(${yesScale})`;
        
        // Move NO button away
        const moveRange = isMobile ? 100 : 200;
        const x = (Math.random() - 0.5) * moveRange;
        const y = (Math.random() - 0.5) * moveRange;
        
        btnNo.style.transform = `translate(${x}px, ${y}px) scale(${Math.max(0.3, 1 - noClickCount * 0.15)})`;
        
        // Change text to be cute
        if(noClickCount <= noTexts.length) {
            btnNo.innerText = noTexts[noClickCount - 1];
        }

        if (noClickCount >= 6) {
            btnNo.style.display = 'none'; // Disappear
            btnYes.style.transform = `scale(${maxScale})`; // Force YES to max safe scale
            if (isMobile) {
                btnYes.style.fontSize = '0.9rem';
                btnYes.style.padding = '8px 12px';
            }
            btnYes.innerText = "OF COURSE YES! 💜";
        }
    });

    // YES button transition
    btnYes.addEventListener('click', () => {
        // Create heart explosion effect
        for(let i = 0; i < 40; i++) {
            setTimeout(createHeart, i * 15);
        }

        // Add a gentle fade out to the container
        document.querySelector('#entry-page .content-wrapper').style.opacity = '0';
        document.querySelector('#entry-page .content-wrapper').style.transition = 'opacity 0.4s ease';

        // Transition pages
        setTimeout(() => {
            entryPage.classList.remove('active');
            songPage.classList.add('active');
        }, 500);
    });

    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '💜';
        heart.style.position = 'absolute';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = `${Math.random() * 25 + 15}px`;
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '100';
        heart.style.transition = 'all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
        
        document.body.appendChild(heart);

        // Animate
        setTimeout(() => {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 400 + 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            heart.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${Math.random()*360}deg) scale(${Math.random() + 0.5})`;
            heart.style.opacity = '0';
        }, 50);

        // Remove
        setTimeout(() => {
            heart.remove();
        }, 900);
    }

    // --- Page 2 (Song) Interactions ---
    const btnPlay = document.getElementById('btn-play');
    const audioPlayer = document.getElementById('audio-player');
    const playIcon = document.querySelector('.play-icon path');
    const playInstruction = document.getElementById('play-instruction');
    const progressContainer = document.getElementById('progress-container');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');

    let isPlaying = false;

    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return m + ":" + (s < 10 ? "0" : "") + s;
    }

    audioPlayer.addEventListener('loadedmetadata', () => {
        progressBar.max = audioPlayer.duration;
        durationEl.innerText = formatTime(audioPlayer.duration);
    });

    if (audioPlayer.readyState >= 1) {
        progressBar.max = audioPlayer.duration;
        durationEl.innerText = formatTime(audioPlayer.duration);
    }

    function updateProgress() {
        progressBar.value = audioPlayer.currentTime;
        currentTimeEl.innerText = formatTime(audioPlayer.currentTime);
    }

    function playbackLoop() {
        if (isPlaying) {
            updateProgress();
            requestAnimationFrame(playbackLoop);
        }
    }

    btnPlay.addEventListener('click', () => {
        if (!isPlaying) {
            try {
                audioPlayer.play();
            } catch(e) {
                console.log("Audio playback requires user interaction or file is missing.");
            }
            
            playIcon.setAttribute('d', 'M6 19h4V5H6v14zm8-14v14h4V5h-4z');
            playIcon.parentElement.style.marginLeft = '0';
            playInstruction.style.display = 'none';
            progressContainer.style.display = 'flex';
            isPlaying = true;
            requestAnimationFrame(playbackLoop);
            
        } else {
            try {
                audioPlayer.pause();
            } catch(e) {}
            
            playIcon.setAttribute('d', 'M8 5v14l11-7z');
            playIcon.parentElement.style.marginLeft = '4px';
            isPlaying = false;
        }
    });

    audioPlayer.addEventListener('seeked', updateProgress);
    audioPlayer.addEventListener('timeupdate', () => {
        if (!isPlaying) updateProgress();
    });

    progressBar.addEventListener('input', () => {
        audioPlayer.currentTime = progressBar.value;
    });
});
