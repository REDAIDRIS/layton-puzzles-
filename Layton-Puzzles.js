// Get DOM elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const prioritySelect = document.getElementById('priority-select');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Render all tasks
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.priority} ${task.completed ? 'completed' : ''}`;

    const taskText = document.createElement('span');
    taskText.textContent = task.text;
    taskText.className = 'task-text';
    li.appendChild(taskText);

    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'task-buttons';

    // Complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✓';
    completeBtn.className = 'complete-btn';
    completeBtn.addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      saveAndRender();
    });

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.addEventListener('click', () => editTask(index));

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      saveAndRender();
    });

    buttonsDiv.appendChild(completeBtn);
    buttonsDiv.appendChild(editBtn);
    buttonsDiv.appendChild(deleteBtn);
    li.appendChild(buttonsDiv);

    taskList.appendChild(li);
  });
}

// Save tasks to localStorage and render
function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

// Add new task
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    text,
    priority: prioritySelect.value,
    completed: false
  });
  taskInput.value = '';
  saveAndRender();
}

// Edit task
function editTask(index) {
  const newText = prompt('Edit task:', tasks[index].text);
  if (newText !== null) {
    tasks[index].text = newText.trim();
    saveAndRender();
  }
}

// Event listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});


renderTasks();
