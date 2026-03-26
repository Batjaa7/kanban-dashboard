function addTodo() {
  const input = document.getElementById("todoInput");
  const text = input.value.trim();

  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  li.onclick = function () {
    li.style.textDecoration =
      li.style.textDecoration === "line-through" ? "none" : "line-through";
  };

  document.getElementById("todoList").appendChild(li);
  input.value = "";
}

function addCard() {
  const input = document.getElementById("cardInput");
  const text = input.value.trim();

  if (text === "") return;

  const card = createCard(text);
  document.getElementById("todoColumn").appendChild(card);
  input.value = "";
}

function createCard(text) {
  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("div");
  title.className = "card-title";
  title.textContent = text;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const btnTodo = document.createElement("button");
  btnTodo.textContent = "To Do";
  btnTodo.onclick = function () {
    document.getElementById("todoColumn").appendChild(card);
  };

  const btnDoing = document.createElement("button");
  btnDoing.textContent = "Doing";
  btnDoing.onclick = function () {
    document.getElementById("doingColumn").appendChild(card);
  };

  const btnDone = document.createElement("button");
  btnDone.textContent = "Done";
  btnDone.onclick = function () {
    document.getElementById("doneColumn").appendChild(card);
  };

  const btnDelete = document.createElement("button");
  btnDelete.textContent = "Delete";
  btnDelete.onclick = function () {
    card.remove();
  };

  actions.appendChild(btnTodo);
  actions.appendChild(btnDoing);
  actions.appendChild(btnDone);
  actions.appendChild(btnDelete);

  card.appendChild(title);
  card.appendChild(actions);

  return card;
}