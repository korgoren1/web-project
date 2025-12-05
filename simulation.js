// Particle Acceleration Animation
const pCanvas = document.getElementById("particleCanvas");
const pCtx = pCanvas.getContext("2d");
let px=50, pspeed=0, accel=0.3;

function animateParticle(){
    pCtx.clearRect(0,0,pCanvas.width,pCanvas.height);
    pCtx.beginPath();
    pCtx.arc(px,100,20,0,Math.PI*2);
    pCtx.fillStyle="#FF4136";
    pCtx.fill();
    pspeed += accel;
    px += pspeed;
    if(px > pCanvas.width-20){ px=50; pspeed=0; }
    requestAnimationFrame(animateParticle);
}
animateParticle();

// Distance-Time Graph
function plotGraph(){
    const data=[50,80,120,170,220,280];
    const gCanvas = document.getElementById("graphCanvas");
    const gCtx = gCanvas.getContext("2d");
    gCtx.clearRect(0,0,gCanvas.width,gCanvas.height);
    gCtx.beginPath();
    gCtx.moveTo(50,gCanvas.height-50);
    data.forEach((point,i)=>{
        let x = 50 + i*100;
        let y = gCanvas.height - 50 - point;
        gCtx.lineTo(x,y);
        gCtx.arc(x,y,4,0,Math.PI*2);
        gCtx.fill();
    });
    gCtx.stroke();
}

// Free Fall Simulation
const fCanvas = document.getElementById("fallCanvas");
const fCtx = fCanvas.getContext("2d");
let fy=20, fSpeed=0, gravity=0.5;

function freeFall(){
    fCtx.clearRect(0,0,fCanvas.width,fCanvas.height);
    fCtx.beginPath();
    fCtx.arc(100,fy,20,0,Math.PI*2);
    fCtx.fillStyle="#0074D9";
    fCtx.fill();
    fSpeed += gravity;
    fy += fSpeed;
    if(fy > fCanvas.height-20){ fy=20; fSpeed=0; }
    requestAnimationFrame(freeFall);
}
freeFall();
