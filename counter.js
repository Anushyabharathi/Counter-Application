let counterId = 0;
const counterNames = new Set();

function toggleDark() {
  document.body.classList.toggle("dark");
}

function addHistory(text) {
  const log = document.getElementById("historyLog");
  log.textContent = text;
}

function addCounter() {
  const name = prompt("Enter Counter Name:");
  if (!name) return;

  const key = name.trim().toLowerCase();
  if (counterNames.has(key)) {
    alert("Counter name already exists!");
    return;
  }
  counterNames.add(key);
  createCounter(name);
}

function createCounter(name) {
  const container = document.getElementById("counters");
  const emptyMsg = document.getElementById("emptyMsg");
  emptyMsg.style.display = "none";
  if (container.children.length === 1) {
    container.classList.add("grid");
  }
  const id = counterId++;
  window["counter" + id] = { value: 0, timer: null, paused: false };
  const card = document.createElement("div");
  card.className = "counter-card";
  card.id = `card-${id}`;
  card.innerHTML = `
    <div class="counter-header">
      <h3>${name}</h3>
      <button class="delete-btn" onclick="deleteCounter(${id})">Delete</button>
    </div>
    <div class="counter-value" id="value-${id}">0</div>
    <div class="controls">
      <button onclick="change(${id}, -1)">−</button>
      <button onclick="reset(${id})">Reset</button>
      <button onclick="change(${id}, 1)">+</button>
    </div>
    <div class="extras">
      Sec <input id="sec-${id}" type="number" value="1" min="1">
      <button onclick="startAuto(${id})">Start</button>
      <button onclick="pauseResume(${id})">Pause</button>
    </div>
  `;
  container.appendChild(card);
  updateUI(id);
  addHistory(`${name} created`);
}

function updateUI(id) {
  const c = window["counter" + id];
  const el = document.getElementById(`value-${id}`);
  if (!c || !el) return;
  el.textContent = c.value;
  el.style.color = c.value > 0 ? "green" : c.value < 0 ? "red" : "black";
}

function change(id, dir) {
  const c = window["counter" + id];
  c.value += dir;
  updateUI(id);
  const name = document.querySelector(`#card-${id} h3`).textContent;
  addHistory(`${name} ${dir > 0 ? "incremented" : "decremented"}`);
}

function reset(id) {
  const c = window["counter" + id];
  c.value = 0;
  updateUI(id);
  const name = document.querySelector(`#card-${id} h3`).textContent;
  addHistory(`${name} reset`);
}

function startAuto(id) {
  const c = window["counter" + id];
  if (c.timer) return;
  const sec = parseInt(document.getElementById(`sec-${id}`).value) || 1;
  c.timer = setInterval(() => change(id, 1), sec * 1000);
  c.paused = false;
  const name = document.querySelector(`#card-${id} h3`).textContent;
  addHistory(`${name} auto started`);
}

function pauseResume(id) {
  const c = window["counter" + id];
  const btn = document.querySelector(`#card-${id} .extras button:last-child`);
  const name = document.querySelector(`#card-${id} h3`).textContent;
  if (!c.paused) {
    clearInterval(c.timer);
    c.timer = null;
    c.paused = true;
    btn.textContent = "Resume";
    addHistory(`${name} paused`);
  } else {
    startAuto(id);
    btn.textContent = "Pause";
    addHistory(`${name} resumed`);
  }
}

function deleteCounter(id) {
  const card = document.getElementById(`card-${id}`);
  const name = card.querySelector("h3").textContent.toLowerCase();
  counterNames.delete(name);
  const c = window["counter" + id];
  if (c.timer) clearInterval(c.timer);
  delete window["counter" + id];
  card.remove();
  const container = document.getElementById("counters");
  const emptyMsg = document.getElementById("emptyMsg");
  if (container.children.length === 0) {
    emptyMsg.style.display = "block";
    container.classList.remove("grid");
  }
  if (container.children.length === 1) {
    container.classList.remove("grid");
  }
  addHistory(`${name} deleted`);
}
