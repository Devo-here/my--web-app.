/* ===========================================
   ELEMENTS
=========================================== */

const loader = document.getElementById("loader");
const loaderMessage = document.getElementById("loaderMessage");
const loaderCountdown = document.getElementById("loaderCountdown");

const introStory = document.getElementById("introStory");
const introTyping = document.getElementById("introTyping");

const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgmusic");

const startBtn = document.getElementById("startBtn");

const messageSection = document.getElementById("messageSection");
const typingText = document.getElementById("typingText");

const gallerySection = document.getElementById("gallerySection");

const giftBtn = document.getElementById("giftBtn");

const memoryStory = document.getElementById("memoryStory");
const memoryTyping = document.getElementById("memoryTyping");

const continueBtn = document.getElementById("continueBtn");

const proposal = document.getElementById("proposal");

const yesBtn = document.getElementById("yesBtn");
const laterBtn = document.getElementById("laterBtn");

const finalScreen = document.getElementById("finalScreen");
const finalMessage = document.getElementById("finalMessage");


/* ===========================================
   TEXT
=========================================== */

const introText = `

Today isn't just another day...

Because today...

Someone incredibly special came into this world.

Someone who can make ordinary moments unforgettable.

Someone whose smile deserves all the happiness in the universe.

Happy Birthday ❤️

`;

const messageText = `

I wanted today to be different.

So instead of giving you just a birthday wish...

I wanted to give you a little experience.

I hope it makes you smile.

`;

const memoryText = `

Every picture you just saw...

is a memory I'll always treasure.

Every laugh.

Every smile.

Every conversation.

Has become a part of my favourite memories.

There is only...

one last thing...

I want to tell you.

`;


/* ===========================================
   TYPEWRITER
=========================================== */

function typeWriter(element,text,speed=40){

    return new Promise(resolve=>{

        element.innerHTML="";

        let i=0;

        function typing(){

            if(i<text.length){

                element.innerHTML+=text.charAt(i);

                i++;

                setTimeout(typing,speed);

            }else{

                resolve();

            }

        }

        typing();

    });

}


/* ===========================================
   MUSIC
=========================================== */

async function playMusic(){

    try{

        music.volume=0;

        await music.play();

        let volume=0;

        const fade=setInterval(()=>{

            volume+=0.02;

            music.volume=Math.min(volume,.8);

            if(volume>=.8){

                clearInterval(fade);

            }

        },120);

    }catch(e){

        console.log("Autoplay blocked");

    }

}


/* ===========================================
   LOADER
=========================================== */

async function startIntro(){

    loaderMessage.classList.add("visible");

    await new Promise(r=>setTimeout(r,1000));

    loaderCountdown.classList.add("visible");

    loaderCountdown.innerHTML="3";

    await new Promise(r=>setTimeout(r,900));

    loaderCountdown.innerHTML="2";

    await new Promise(r=>setTimeout(r,900));

    loaderCountdown.innerHTML="1";

    await new Promise(r=>setTimeout(r,900));

    loaderCountdown.classList.add("boom");

    loaderCountdown.innerHTML="✨";

    await new Promise(r=>setTimeout(r,1200));

    loader.style.display="none";

    introStory.classList.remove("hidden");

    await typeWriter(introTyping,introText,100);

    await new Promise(r=>setTimeout(r,1200));

    introStory.classList.add("hidden");

    mainContent.classList.remove("hidden");

}


/* ===========================================
   START BUTTON
=========================================== */

startBtn.addEventListener("click",async()=>{

    playMusic();

    messageSection.classList.remove("hidden");

    messageSection.scrollIntoView({

        behavior:"smooth"

    });

    await typeWriter(

        typingText,

        messageText,

        100

    );

    setTimeout(()=>{

        gallerySection.scrollIntoView({

            behavior:"smooth"

        });

    },1200);

});


/* ===========================================
   START WEBSITE
=========================================== */

window.addEventListener("load",()=>{

    startIntro();

});
/* ===========================================
   IMAGE SLIDER
=========================================== */

let currentSlide = 0;

const slides = document.querySelectorAll(".slide");

const captions = [

"Sweet moments together ❤️",

"You look beautiful here ✨",

"My favourite smile 😊",

"A memory I'll always keep 💕",

"This picture always makes me smile 🌸",

"Happy Birthday Princess ❤️"

];

const caption = document.querySelector(".caption-text");

function showSlide(index){

    slides.forEach(slide=>{

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

    if(caption){

        caption.innerHTML=captions[index];

    }

}

function nextSlide(){

    currentSlide++;

    if(currentSlide>=slides.length){

        currentSlide=0;

    }

    showSlide(currentSlide);

}

setInterval(nextSlide,3500);



/* ===========================================
   PLANE ANIMATION
=========================================== */

const planeContainer=document.getElementById("planeContainer");

const plane=document.getElementById("plane");

function launchPlane(){

    if(!plane)return;

    planeContainer.classList.remove("hidden");

    plane.classList.add("fly");

    const heartInterval=setInterval(()=>{

        createPlaneHeart();

    },170);

    plane.addEventListener("animationend",()=>{

        clearInterval(heartInterval);

        plane.classList.remove("fly");

        planeContainer.classList.add("hidden");

    },{once:true});

}

function createPlaneHeart(){

    const heart=document.createElement("div");

    heart.className="plane-heart";

    heart.innerHTML="💖";

    const rect=plane.getBoundingClientRect();

    heart.style.left=rect.left+"px";

    heart.style.top=rect.top+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },1500);

}



/* ===========================================
   GIFT BUTTON
=========================================== */

giftBtn.addEventListener("click",async()=>{

    gallerySection.classList.add("hidden");

    memoryStory.classList.remove("hidden");

    memoryStory.scrollIntoView({

        behavior:"smooth"

    });

    await typeWriter(

        memoryTyping,

        memoryText,

        100

    );

    continueBtn.classList.remove("hidden");

});



/* ===========================================
   CONTINUE BUTTON
=========================================== */

continueBtn.addEventListener("click",()=>{

    memoryStory.classList.add("hidden");

    proposal.classList.remove("hidden");

    proposal.scrollIntoView({

        behavior:"smooth"

    });

});



/* ===========================================
   START BUTTON
=========================================== */

startBtn.addEventListener("click",async()=>{

    launchPlane();

    messageSection.classList.remove("hidden");

    messageSection.scrollIntoView({

        behavior:"smooth"

    });

    await typeWriter(

        typingText,

        messageText,

        100

    );

    setTimeout(()=>{

        gallerySection.scrollIntoView({

            behavior:"smooth"

        });

    },1200);

});
/* ===========================================
   YES BUTTON
=========================================== */

yesBtn.addEventListener("click",()=>{

    proposal.classList.add("hidden");

    finalScreen.classList.remove("hidden");

    finalScreen.scrollIntoView({

        behavior:"smooth"

    });

    finalMessage.innerHTML="You Made Me The Happiest Person Alive 💖💕";

    launchConfetti();

    launchFireworks();

});


/* ===========================================
   LATER BUTTON
=========================================== */

laterBtn.addEventListener("click",()=>{

    alert(
`Thank you for reading everything ❤️

No pressure at all.

Your friendship already means a lot to me.

Happy Birthday 🎂`
    );

});


/* ===========================================
   FLOATING HEARTS
=========================================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="105vh";

    heart.style.fontSize=(20+Math.random()*25)+"px";

    heart.style.opacity=Math.random();

    heart.style.pointerEvents="none";

    heart.style.animation="floatUp 6s linear forwards";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

setInterval(createHeart,500);



/* ===========================================
   CONFETTI
=========================================== */

function launchConfetti(){

    const canvas=document.getElementById("confetti");

    const ctx=canvas.getContext("2d");

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

    const pieces=[];

    const colors=[

        "#ff4d88",

        "#ffd166",

        "#6bf1ff",

        "#ffffff",

        "#ff66cc"

    ];

    for(let i=0;i<180;i++){

        pieces.push({

            x:Math.random()*canvas.width,

            y:-Math.random()*canvas.height,

            size:6+Math.random()*8,

            dx:-2+Math.random()*4,

            dy:2+Math.random()*5,

            color:colors[Math.floor(Math.random()*colors.length)],

            angle:Math.random()*360

        });

    }

    function animate(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        pieces.forEach(p=>{

            p.x+=p.dx;

            p.y+=p.dy;

            p.angle+=5;

            ctx.save();

            ctx.translate(p.x,p.y);

            ctx.rotate(p.angle*Math.PI/180);

            ctx.fillStyle=p.color;

            ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);

            ctx.restore();

        });

        requestAnimationFrame(animate);

    }

    animate();

}



/* ===========================================
   FIREWORKS
=========================================== */

function launchFireworks(){

    const canvas=document.getElementById("fireworks");

    const ctx=canvas.getContext("2d");

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

    const particles=[];

    function burst(x,y){

        for(let i=0;i<80;i++){

            particles.push({

                x,

                y,

                speed:2+Math.random()*4,

                angle:Math.random()*Math.PI*2,

                alpha:1,

                color:`hsl(${Math.random()*360},100%,70%)`

            });

        }

    }

    for(let i=0;i<8;i++){

        setTimeout(()=>{

            burst(

                Math.random()*canvas.width,

                Math.random()*canvas.height/2

            );

        },i*500);

    }

    function draw(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        particles.forEach(p=>{

            p.x+=Math.cos(p.angle)*p.speed;

            p.y+=Math.sin(p.angle)*p.speed;

            p.alpha-=0.01;

            if(p.alpha>0){

                ctx.globalAlpha=p.alpha;

                ctx.fillStyle=p.color;

                ctx.beginPath();

                ctx.arc(p.x,p.y,3,0,Math.PI*2);

                ctx.fill();

            }

        });

        requestAnimationFrame(draw);

    }

    draw();

}
/* ===========================================
   CUSTOM CURSOR
=========================================== */

const customCursor = document.getElementById("customCursor");

if(customCursor){

    window.addEventListener("mousemove",(e)=>{

        customCursor.style.left=e.clientX+"px";
        customCursor.style.top=e.clientY+"px";

    });

    document.querySelectorAll("button,img,.glass").forEach(el=>{

        el.addEventListener("mouseenter",()=>{

            customCursor.classList.add("active");

        });

        el.addEventListener("mouseleave",()=>{

            customCursor.classList.remove("active");

        });

    });

}

/* ===========================================
   BUTTON RIPPLE EFFECT
=========================================== */

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",(e)=>{

        const ripple=document.createElement("span");

        ripple.className="ripple";

        ripple.style.left=e.offsetX+"px";

        ripple.style.top=e.offsetY+"px";

        button.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },700);

    });

});


/* ===========================================
   SPARKLES
=========================================== */

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.innerHTML="✨";

    sparkle.style.position="fixed";

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.top=Math.random()*100+"vh";

    sparkle.style.pointerEvents="none";

    sparkle.style.opacity=.8;

    sparkle.style.fontSize=(8+Math.random()*14)+"px";

    sparkle.style.animation="sparkleAnim 3s linear forwards";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },3000);

}

setInterval(createSparkle,900);


/* ===========================================
   WINDOW RESIZE
=========================================== */

window.addEventListener("resize",()=>{

    const confetti=document.getElementById("confetti");

    const fireworks=document.getElementById("fireworks");

    if(confetti){

        confetti.width=window.innerWidth;
        confetti.height=window.innerHeight;

    }

    if(fireworks){

        fireworks.width=window.innerWidth;
        fireworks.height=window.innerHeight;

    }

});


/* ===========================================
   CONSOLE MESSAGE
=========================================== */

console.log("%cHappy Birthday ❤️","font-size:28px;color:#ff4d88;font-weight:bold;");
console.log("%cMade with ❤️ by Guruttam","font-size:16px;color:#ffffff;");