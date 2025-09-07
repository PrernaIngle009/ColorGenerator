let btn1 = document.getElementById("col1");
let btn2 = document.getElementById("col2");
let colorCode = document.querySelector(".colCode");
let directionbtns = document.querySelectorAll(".directions span");
let gradType = document.getElementById("grad");
let rgb1 = "#000000";
let rgb2 = "#ffffff";
let direction = "to right";
const hexValues = () => {
  let color = "0123456789abcdef";
  let code = "#";
  for (let i = 0; i < 6; i++) {
    code = code + color[Math.floor(Math.random() * 16)];
  }
  return code;
};
function handleBtn1() {
  rgb1 = hexValues();
  btn1.innerHTML = rgb1;
  updateGradient();
  colorCode.addEventListener("click", () => {
    navigator.clipboard.writeText(colorCode.innerText);
    toast();
  });
}
function handleBtn2() {
  rgb2 = hexValues();
  btn2.innerHTML = rgb2;
  updateGradient();
  colorCode.addEventListener("click", () => {
    navigator.clipboard.writeText(colorCode.innerText);
    toast();
  });
}
function updateGradient() {
  const selectedType = gradType.value;
  let gradString = "";
  if (selectedType === "linear") {
    gradString = `linear-gradient(${direction}, ${rgb1}, ${rgb2})`;
  } else if (selectedType === "radial") {
    gradString = `radial-gradient(circle, ${rgb1}, ${rgb2})`;
  }
  document.body.style.backgroundImage = gradString;
  colorCode.innerText = `background-image: ${gradString};`;
}
function toast() {
  let toast = document.createElement("span");
  toast.classList.add("toast");
  toast.innerHTML = "Copied!";
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 1000);
}
directionbtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    direction = btn.dataset.value;
    updateGradient();
  });
});
if (gradType) {
  gradType.addEventListener("change", updateGradient);
}
btn1.addEventListener("click", handleBtn1);
btn2.addEventListener("click", handleBtn2);
