let tasks = JSON.parse(localStorage.getItem('myTasks')) || [
    { id: 1, text: 'Изучить LocalStorage', completed: false }
];

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const taskList = document.getElementById('task-list');
const totalCounter = document.getElementById('total-count');
const doneCounter = document.getElementById('done-count');

function saveToLocalStorage() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function render() {
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <button class="btn-check" onclick="toggleTask(${task.id})">
                ${task.completed ? '●' : '○'}
            </button>
            <span class="task-text" onclick="toggleTask(${task.id})">${task.text}</span>
            <button class="btn-delete" onclick="deleteTask(${task.id})">×</button>
        `;
        
        taskList.appendChild(li);
    });

    totalCounter.textContent = tasks.length;
    doneCounter.textContent = tasks.filter(t => t.completed).length;

    saveToLocalStorage();
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTask = {
        id: Date.now(),
        text: input.value,
        completed: false
    };
    tasks.push(newTask);
    input.value = '';
    render();
});

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    render();
}

function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    render();
}

render();
