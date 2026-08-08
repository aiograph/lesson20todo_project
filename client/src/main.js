//imports
import { createTodo, deleteTodo, getTodos, updateTodos } from './api';
import { renderTodos } from './render';
import './style.css';

//selectors
const todoForm = document.querySelector('#todo-form');
const todoList = document.querySelector('#todo-list');
const statusElement = document.querySelector('#status');

//status change/show
function showStatus(message, type = ''){
    statusElement.textContent = message;
    statusElement.className = type;
};

//show todos
async function loadTodos(){
    try{
        showStatus('Loading....');
        const todos = await getTodos();
        renderTodos(todos);
        showStatus('');
    } catch(error){
        showStatus(`ERROR: ${error}`);
    };
};

//adding tasks
todoForm.addEventListener('submit', async e => {
    e.preventDefault();

    const formData = new FormData(todoForm);
    const text = formData.get('todo').trim();

    if(!text){
        showStatus('Enter text pls');
        return;
    };

    try{
        showStatus('adding....');
        await createTodo(text);
        todoForm.reset();
        await loadTodos();
        showStatus('success');
    } catch(error){
        showStatus(`ERROR: ${error}`);
    };
});

todoList.addEventListener('click', async e => {
    const todoItem = e.target.closest('.todo-item');
    
    if(!todoItem){
        return;
    };

    const todoId = todoItem.dataset.id;
    const deleteButton = e.target.closest('.delete-button');

    if(deleteButton){
        try{
            await deleteTodo(todoId);
            await loadTodos();
            showStatus('delete');
        } catch(error){
            showStatus(`ERROR: ${error}`);
        };
        return;
    };

    const checkbox = e.target.closest('.todo-checkbox');

    if(checkbox){
        try{
            await updateTodos(todoId, {
                completed: checkbox.checked
            });

            await loadTodos();
        } catch(error){
            showStatus(`ERROR: ${error}`);
        };
    };
});

loadTodos();