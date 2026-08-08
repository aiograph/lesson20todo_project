const todoList = document.querySelector('#todo-list');

function createTodoMarkup(todo){
    return `
    <li class="todo-item ${todo.completed ? "completed" : ""}" data-id="${todo.id}">
        <label>
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? "checked" : ""} />
            <span>${todo.text}</span>
        </label>

        <button type="button" class="delete-button">Delete</button>
    </li>
    `
}

export function renderTodos(todos){
    if(todos.length === 0){
        todoList.innerHTML = `
            <li class="empty-message">
                Завдань поки немає
            </li>
        `
        
        return
    }

    todoList.innerHTML = todos.map(createTodoMarkup).join("");
}