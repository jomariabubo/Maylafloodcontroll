document.addEventListener("DOMContentLoaded", () => {
const intensity = document.getElementById("intensity");
if (!intensity) return; // only runs on Home page

const intensityValue = document.getElementById("intensityValue");
const water = document.getElementById("water");
const raindrops = document.getElementById("raindrops");
const riskText = document.getElementById("riskText");
const adviceText = document.getElementById("adviceText");

function update(val) {
intensityValue.textContent = val;
water.style.height = 10 + (val * 0.7) + "%";

raindrops.innerHTML = "";
for (let i = 0; i < val / 2; i++) {
const drop = document.createElement("div");
drop.className = "drop";
drop.style.left = Math.random() * 100 + "%";
drop.style.animationDuration = 0.5 + Math.random() + "s";
raindrops.appendChild(drop);
}

if (val < 30) {
riskText.textContent = "Low";
adviceText.textContent = "Monitor weather updates.";
riskText.style.color = "lightgreen";
} else if (val < 60) {
riskText.textContent = "Moderate";
adviceText.textContent = "Prepare to move valuables.";
riskText.style.color = "orange";
} else {
riskText.textContent = "High";
adviceText.textContent = "Evacuate to safe shelter.";
riskText.style.color = "red";
}
}

const style = document.createElement("style");
style.textContent = `
.drop {
position:absolute;
width:2px; height:15px;
background:rgba(255,255,255,0.7);
top:-20px;
animation: fall linear infinite;
}
@keyframes fall {
to { transform:translateY(250px); opacity:0; }
}
`;
document.head.appendChild(style);

update(intensity.value);
intensity.addEventListener("input", e => update(e.target.value));
});