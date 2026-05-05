const textarea = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

function saveAndRender() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    render();
}

function render() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
                <button class="edit-btn" onclick="editTask(${index})">✏️</button>
                <button class="delete-btn" onclick="deleteTask(${index})">✖</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const text = textarea.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            textarea.value = '';
            saveAndRender();
        }
    }
});

window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
};

window.deleteTask = (index) => {
    tasks.splice(index, 1);
    saveAndRender();
};

window.editTask = (index) => {
    const newName = prompt("Update task name:", tasks[index].text);
    if (newName !== null && newName.trim() !== "") {
        tasks[index].text = newName.trim();
        saveAndRender();
    }
};

render();