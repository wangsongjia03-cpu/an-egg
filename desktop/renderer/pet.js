const api = window.anEgg;
const image = document.getElementById("desktop-pet-image");
const pet = document.getElementById("desktop-pet");
const bubble = document.getElementById("pet-bubble");

const phrases = [
  "谁去明天遇见我，别让今天叫住我了。",
  "珠玉早沉浮在泥沙。",
  "被爱的人爱着，幸福让人眩晕。",
  "谁愿未风先雨，谁在雨过天晴。",
  "光是遇见过，已是最美丽的诗歌。",
  "每一片与众不同的云彩，都需要找到天空去存在。",
  "我表示理解，哪怕有眼泪找不着北。",
  "鼻子耳朵眼睛，自己会思考，没有什么想不通。",
  "其实天地都还在，其实谁都没走开。",
  "有一生相处，我们还有时间。",
  "幸好我们的心拧成一片一片一片。",
  "应该炫耀我们手指上长了茧。",
  "这是我的决定，决定把我们变成美好的记忆。",
  "总有人在乎，总有人羡慕，总有人与我同舞。",
  "永远都记得最初的自己，相信去爱只需要有勇气。",
  "你没说的我都明白，只要你回头我就一直在。",
  "天怪乖，地怪乖，可爱可爱，有花就开。",
  "人的成长，不过就是用心交换阵痛一场。",
  "别遮住善意的光。",
  "相信风有风的曲折，尘埃有它的骨骼。",
  "手有花香，就有邂逅。",
  "不押韵也没关系，不合拍也没问题。",
  "我们交换吧，姓氏背后的辽阔。",
  "就让我听见你，借给我你的潮汐。",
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
