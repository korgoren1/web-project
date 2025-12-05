function calculateSpeed(){
    const d = parseFloat(document.getElementById("distance").value);
    const t = parseFloat(document.getElementById("time").value);
    if(isNaN(d)||isNaN(t)||t===0){ alert("Enter valid numbers"); return;}
    document.getElementById("speedResult").innerText = "Speed = "+(d/t).toFixed(2)+" m/s";
}

function calculateVelocity(){
    const s = parseFloat(document.getElementById("displacement").value);
    const t = parseFloat(document.getElementById("vTime").value);
    if(isNaN(s)||isNaN(t)||t===0){ alert("Enter valid numbers"); return;}
    document.getElementById("velocityResult").innerText = "Velocity = "+(s/t).toFixed(2)+" m/s";
}

function calculateAcceleration(){
    const dv = parseFloat(document.getElementById("changeVelocity").value);
    const t = parseFloat(document.getElementById("aTime").value);
    if(isNaN(dv)||isNaN(t)||t===0){ alert("Enter valid numbers"); return;}
    document.getElementById("accelerationResult").innerText = "Acceleration = "+(dv/t).toFixed(2)+" m/s²";
}

function calculateFinalVelocity(){
    const u = parseFloat(document.getElementById("initialVelocity").value);
    const a = parseFloat(document.getElementById("acceleration").value);
    const t = parseFloat(document.getElementById("time").value);
    if(isNaN(u)||isNaN(a)||isNaN(t)){ alert("Enter valid numbers"); return;}
    const v = u + a*t;
    document.getElementById("finalVelocityResult").innerText = "Final Velocity = "+v.toFixed(2)+" m/s";
}
