const STORAGE_KEY = 'todos';

const toDoForm = document.getElementById('toDoForm');
const toDoInput = document.getElementById('toDoInput');
const toDoList = document.getElementById('toDoList');
const filterGroup = document.getElementById('filterGroup');
const emptyMsg = document.getElementById('emptyMsg');
const countText = document.getElementById('countText');
const clearDoneBtn = document.getElementById('clearDone');

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

let todos = loadTodos();
let filter = 'all';

function addTodo(text) {
  todos = [...todos, { id: Date.now(), text, done: false }];
  render();
}
function toggleTodo(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  render();
}

function removeTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  render();
}

function clearDone() {
  todos = todos.filter((t) => !t.done);
  render();
}

function render() {
  const visible = todos.filter((t) => {
    if (filter === 'pending') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  toDoList.textContent = '';
  visible.forEach((t) => {
    const li = document.createElement('li');
    li.dataset.id = t.id;
    li.className = t.done ? 'done' : '';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = t.done;

    const span = document.createElement('span');
    span.textContent = t.text;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.textContent = '✕';
    nutXoa.className = 'remove';

    li.append(checkbox, span, nutXoa);
    toDoList.append(li);
  });
  emptyMsg.hidden = visible.length > 0;
  const remaining = todos.filter((t) => !t.done).length;
  countText.textContent = `${remaining} việc còn lại`;
  clearDoneBtn.hidden = !todos.some((t) => t.done);
  saveTodos();
}

toDoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = toDoInput.value.trim();
  if (text === '') return;
  addTodo(text);
  toDoInput.value = '';
});

toDoList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.matches('.remove')) removeTodo(id);
  else if (e.target.matches('input')) toggleTodo(id);
});

filterGroup.addEventListener('click', (e) => {
  if (!e.target.matches('button')) return;
  filter = e.target.dataset.filter;
  filterGroup
    .querySelectorAll('button')
    .forEach((b) => b.classList.toggle('active', b === e.target));
  render();
});

clearDoneBtn.addEventListener('click', clearDone);

render();
