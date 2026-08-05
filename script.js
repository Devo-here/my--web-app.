// Loading Screen
const loaderMessage = document.getElementById("loaderMessage");
const loaderCountdown = document.getElementById("loaderCountdown");
const stars = document.querySelector(".stars");
const introTyping = document.getElementById("introTyping");
const introStory = document.getElementById("introStory");
const memoryTyping = document.getElementById("memoryTyping");
const memoryStory = document.getElementById("memoryStory");
const continueBtn = document.getElementById("continueBtn");
const music = document.getElementById("bgmusic");
let musicFadeInterval = null;

const introMessage = `
Today is not just another day...

It is the day someone very special came into this world.

Happy Birthday ❤️
`;

const memoryMessage = `
Every picture you just saw...

is a memory I will always treasure.

And there is one last thing I want to tell you ❤️
`;

function fadeMusicTo(targetVolume, duration = 4000) {
    if (!music) return;
    const startVolume = music.volume;
    const delta = targetVolume - startVolume;
    const stepTime = 50;
    const steps = Math.ceil(duration / stepTime);
    let currentStep = 0;
    clearInterval(musicFadeInterval);
    musicFadeInterval = setInterval(() => {
        currentStep += 1;
        music.volume = Math.min(1, Math.max(0, startVolume + (delta * currentStep) / steps));
        if (currentStep >= steps) {
            clearInterval(musicFadeInterval);
        }
    }, stepTime);
}

function showLoaderMessage() {
    loaderMessage.classList.add("visible");
}

function showCountdown(text, isBoom = false) {
    loaderCountdown.textContent = text;
    loaderCountdown.classList.add("visible");
    if (isBoom) {
        loaderCountdown.classList.add("boom");
    } else {
        loaderCountdown.classList.remove("boom");
    }
}

window.addEventListener("load", async () => {
    if (stars) {
        setTimeout(() => {
            stars.classList.add("visible");
        }, 500);
    }

    setTimeout(showLoaderMessage, 600);

    try {
        music.volume = 0;
        await music.play();
        fadeMusicTo(0.8, 4500);
    } catch (error) {
        console.warn("Audio playback blocked or failed:", error);
    }

    setTimeout(() => showCountdown("3..."), 1800);
    setTimeout(() => showCountdown("2..."), 2500);
    setTimeout(() => showCountdown("1..."), 3200);
    setTimeout(() => showCountdown("Boom!", true), 3900);

    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
        document.getElementById("introStory").classList.remove("hidden");

        typeWriter(
            introMessage,
            document.getElementById("introTyping"),
            110,
            function() {
                setTimeout(() => {
                    document.getElementById("introStory").classList.add("hidden");
                    document.getElementById("mainContent").classList.remove("hidden");
                }, 1500);
            }
        );
    }, 4700);
});

function typeWriter() {
    // Backward-compatible typeWriter:
    // - New signature: typeWriter(element, text, speed = 80) -> returns Promise
    // - Old signature: typeWriter(text, element, speed, callback)
    const args = Array.from(arguments);

    // Helper to create and manage a blinking cursor
    function createCursor(el) {
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        cursor.textContent = '|';
        el.appendChild(cursor);
        return cursor;
    }

    // New-style: element first
    if (args[0] instanceof Element) {
        const element = args[0];
        const text = String(args[1] || '');
        const speed = Number(args[2] || 80);

        element.innerHTML = '';
        let i = 0;
        const cursor = createCursor(element);

        return new Promise((resolve) => {
            function type() {
                if (i < text.length) {
                    cursor.insertAdjacentText('beforebegin', text.charAt(i));
                    i++;
                    setTimeout(type, speed);
                } else {
                    cursor.remove();
                    resolve();
                }
            }
            type();
        });
    }

    // Old-style: text, element, speed, callback
    const text = String(args[0] || '');
    const element = args[1];
    const speed = Number(args[2] || 80);
    const callback = typeof args[3] === 'function' ? args[3] : null;

    if (!element) return;
    element.innerHTML = '';
    let i = 0;
    const cursor = createCursor(element);

    function typing() {
        if (i < text.length) {
            cursor.insertAdjacentText('beforebegin', text.charAt(i));
            i++;
            setTimeout(typing, speed);
        } else {
            cursor.remove();
            if (callback) callback();
        }
    }

    typing();
}

// Background Music

music.volume = 0.8;

const startBtn = document.getElementById("startBtn");
const planeContainer = document.getElementById("planeContainer");
const plane = document.getElementById("plane");
let planeRunning = false;
let planeHeartInterval = null;

function createPlaneHeart() {
    const heart = document.createElement("div");
    heart.className = "plane-heart";
    heart.textContent = "💗";
    const rect = plane.getBoundingClientRect();
    heart.style.left = `${rect.left + rect.width * 0.6 + (Math.random() * 16 - 8)}px`;
    heart.style.top = `${rect.top + rect.height * 0.5 + (Math.random() * 8 - 4)}px`;
    heart.style.fontSize = `${14 + Math.random() * 10}px`;
    heart.style.animationDuration = `${1.1 + Math.random() * 0.4}s`;
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 1600);
}

function onPlaneComplete() {
    plane.classList.remove("fly");
    planeContainer.classList.add("hidden");
    planeRunning = false;
    clearInterval(planeHeartInterval);
    planeHeartInterval = null;
}

function launchPlaneWithHearts() {
    if (planeRunning) return;
    planeRunning = true;
    planeContainer.classList.remove("hidden");
    plane.classList.add("fly");
    planeHeartInterval = setInterval(() => {
        createPlaneHeart();
    }, 180);
    plane.addEventListener("animationend", onPlaneComplete, { once: true });
}

startBtn.addEventListener("click", async () => {

    try {
        await music.play();
    } catch (error) {
        console.warn("Audio playback blocked or failed:", error);
    }

    launchPlaneWithHearts();

    document.querySelector("#gallerySection").scrollIntoView({
        behavior: "smooth"
    });

});

function showMemoryStory() {
    const gallerySection = document.getElementById("gallerySection");
    if (gallerySection) {
        gallerySection.classList.add("hidden");
    }
    if (memoryStory) {
        memoryStory.classList.remove("hidden");
    }
    if (memoryTyping) {
        typeWriter(memoryMessage, memoryTyping, 100, () => {
            if (continueBtn) {
                continueBtn.classList.remove("hidden");
            }
        });
    }
    if (memoryStory) {
        memoryStory.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

if (continueBtn) {
    continueBtn.addEventListener("click", () => {
        document.getElementById("memoryStory").classList.add("hidden");
        document.getElementById("proposal").classList.remove("hidden");
    });
}

// Do not start typing until after the intro loader hides


// Image Slider

let current = 0;

const slides = document.querySelectorAll(".slide");

function nextSlide(){

    slides[current].classList.remove("active");

    current++;

    if(current >= slides.length){

        current = 0;

    }

    slides[current].classList.add("active");
    updateCaption(current);

}

function updateCaption(index) {
    const captions = [
        "Sweet moments together",
        "A perfect birthday memory",
        "Smiles worth a thousand words",
        "Cherished days with you",
        "Together in every picture",
        "Captured joy forever"
    ];
    const captionText = document.querySelector('.caption-text');
    if (captionText) {
        captionText.textContent = captions[index] || "Sweet moments together";
    }
}

setInterval(nextSlide,3000);


// Open Proposal

document.getElementById("giftBtn").addEventListener("click",()=>{

    document.getElementById("proposal").classList.remove("hidden");

    document.getElementById("proposal").scrollIntoView({

        behavior:"smooth"

    });

});


// YES Button

document.getElementById("yesBtn").addEventListener("click", async () => {

    if (music.paused) {
        try {
            await music.play();
        } catch (error) {
            console.warn("Audio playback blocked or failed:", error);
        }
    }

    document.getElementById("proposal").classList.add("hidden");

    document.getElementById("finalScreen").classList.remove("hidden");

    document.getElementById("finalMessage").innerHTML="❤️ You made my day ❤️";

    document.getElementById("finalScreen").scrollIntoView({

        behavior:"smooth"

    });

    setTimeout(() => {
        launchFireworks();
        launchConfetti();
    }, 400);

});


// Later Button

document.getElementById("laterBtn").addEventListener("click",()=>{

    alert("Thank you for reading everything ❤️ Happy Birthday!");

});


// Floating Hearts

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="100vh";

    heart.style.fontSize=(20+Math.random()*20)+"px";

    heart.style.opacity=Math.random();

    heart.style.animation="floatUp 6s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

setInterval(createHeart,400);

function launchConfetti() {
    const confettiCanvas = document.getElementById("confetti");
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const confettiParticles = [];
    const colors = ["#ff4d88", "#ffd166", "#6bf1ff", "#ffffff", "#f5a623"];

    for (let i = 0; i < 180; i++) {
        confettiParticles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            size: 6 + Math.random() * 8,
            speedX: -2 + Math.random() * 4,
            speedY: 2 + Math.random() * 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: -0.05 + Math.random() * 0.12,
        });
    }

    let confettiFrame = 0;

    function drawConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        confettiParticles.forEach((particle) => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.rotation += particle.rotationSpeed;

            if (particle.y > confettiCanvas.height) {
                particle.y = -20;
                particle.x = Math.random() * confettiCanvas.width;
            }

            ctx.save();
            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.rotation);
            ctx.fillStyle = particle.color;
            ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
            ctx.restore();
        });

        confettiFrame += 1;
        if (confettiFrame < 5000) {
            requestAnimationFrame(drawConfetti);
        } else {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
    }

    drawConfetti();
}

function launchFireworks() {
    const fireworksCanvas = document.getElementById("fireworks");
    const ctx = fireworksCanvas.getContext("2d");
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;

    const fireworks = [];

    function createFirework() {
        const x = Math.random() * fireworksCanvas.width * 0.8 + fireworksCanvas.width * 0.1;
        const y = Math.random() * fireworksCanvas.height * 0.4 + fireworksCanvas.height * 0.1;
        const color = `hsl(${Math.floor(Math.random() * 360)}, 100%, 70%)`;
        const particles = [];

        for (let i = 0; i < 30; i++) {
            particles.push({
                x,
                y,
                speed: 2 + Math.random() * 4,
                angle: Math.random() * Math.PI * 2,
                alpha: 1,
                decay: 0.01 + Math.random() * 0.015,
                color,
            });
        }

        fireworks.push({ particles });
    }

    function drawFireworks() {
        ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

        fireworks.forEach((firework, index) => {
            firework.particles.forEach((particle) => {
                particle.x += Math.cos(particle.angle) * particle.speed;
                particle.y += Math.sin(particle.angle) * particle.speed;
                particle.alpha -= particle.decay;

                if (particle.alpha > 0) {
                    ctx.globalAlpha = particle.alpha;
                    ctx.fillStyle = particle.color;
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            firework.particles = firework.particles.filter((p) => p.alpha > 0);
            if (firework.particles.length === 0) {
                fireworks.splice(index, 1);
            }
        });

        if (fireworks.length > 0) {
            requestAnimationFrame(drawFireworks);
        }
    }

    for (let i = 0; i < 20; i++) {
        setTimeout(createFirework, i * 200);
    }

    drawFireworks();
}

// Custom cursor
const customCursor = document.getElementById("customCursor");
const cursorInner = customCursor?.querySelector(".cursor-inner");

window.addEventListener("mousemove", (event) => {
    if (!customCursor) return;
    customCursor.style.left = `${event.clientX}px`;
    customCursor.style.top = `${event.clientY}px`;
});

const interactiveElements = document.querySelectorAll("button, a");
if (customCursor) {
    interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            customCursor.classList.add("active");
        });
        element.addEventListener("mouseleave", () => {
            customCursor.classList.remove("active");
        });
    });
}

window.addEventListener("mousedown", () => {
    if (!customCursor) return;
    customCursor.style.transform = "translate(-50%, -50%) scale(0.85)";
});

window.addEventListener("mouseup", () => {
    if (!customCursor) return;
    customCursor.style.transform = "translate(-50%, -50%) scale(1)";
});
