const api = window.anEgg;
const image = document.getElementById("desktop-pet-image");
const pet = document.getElementById("desktop-pet");
const bubble = document.getElementById("pet-bubble");

const phrases = [
  "你戳到我啦。",
  "今天也一起慢慢来。",
  "完成一点点，也值得记住。",
  "我会一直待在这里。",
  "先做眼前的一小步吧。",
  "有花就开。",
  "不合拍也没问题。",
  "只要你回头，我就一直在。",
  "今天又孵化了一点勇敢。",
];

let state = null;
let drag = null;
let bubbleTimer = null;

function showBubble(message, celebrate = false) {
  bubble.textContent = message;
  bubble.classList.add("is-visible");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("is-visible"), 4200);
  if (celebrate) {
    pet.classList.remove("is-celebrating");
    requestAnimationFrame(() => pet.classList.add("is-celebrating"));
    setTimeout(() => pet.classList.remove("is-celebrating"), 700);
  }
}

function render(nextState) {
  state = nextState;
  if (!state?.adopted) {
    image.src = "./assets/brand/an-egg-app-icon.png";
    image.alt = "等待被领养的蛋";
    showBubble("先打开 An Egg，领养一颗蛋吧。", false);
    return;
  }
  image.src = `./assets/pets/pet-${state.petId || 1}.png`;
  image.alt = "你的 An Egg 桌面宠物";
}

pet.addEventListener("pointerdown", (event) => {
  drag = { pointerId: event.pointerId, x: event.screenX, y: event.screenY, moved: false };
  pet.setPointerCapture(event.pointerId);
  api.setClickThrough(false);
  api.startDrag(event.screenX, event.screenY);
});

pet.addEventListener("pointermove", (event) => {
  if (!drag) return;
  if (Math.hypot(event.screenX - drag.x, event.screenY - drag.y) > 5) drag.moved = true;
  if (drag.moved) api.moveDrag(event.screenX, event.screenY);
});

function endDrag() {
  if (!drag) return;
  const moved = drag.moved;
  pet.releasePointerCapture?.(drag.pointerId);
  drag = null;
  api.endDrag();
  if (!moved) showBubble(phrases[Math.floor(Math.random() * phrases.length)], true);
}

pet.addEventListener("pointerup", endDrag);
pet.addEventListener("pointercancel", endDrag);
pet.addEventListener("dblclick", () => api.openPanel());
pet.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  api.openPanel();
});
pet.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    showBubble(phrases[Math.floor(Math.random() * phrases.length)], true);
  }
});

document.addEventListener("mousemove", (event) => {
  if (drag) return;
  api.setClickThrough(!event.target.closest("[data-interactive]"));
});

document.addEventListener("mouseleave", () => {
  if (!drag) api.setClickThrough(true);
});

api.onState(render);
api.onReminder((message) => showBubble(message, true));
api.onCelebrate((message) => showBubble(message, true));

api.getState().then(render);
