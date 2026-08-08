const BASE_URL = 'http://localhost:3000/todos';

async function request(url, options = {}){
    const response = await fetch(url, options);

    if(!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
    };

    if(response.status === 204){
        return null;
    };

    return response.json();
};

//GET
export async function getTodos(){
    try{
        return await request(BASE_URL);
    } catch(error){
        console.error(error.message);
        throw error;
    };
};

//POST 
export async function createTodo(text){
    try{
        return await request(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                text,
                completed: false
            })
        });
    } catch(error){
        console.error(error.message);
        throw error;
    };
};

//PATCH
export async function updateTodos(id, changes){
    try{
        return await request(`${BASE_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": 'application/json'
            },
            body: JSON.stringify(changes)
        });
    } catch(error){
        console.error(error.message);
        throw error;
    };
};

//DELETE
export async function deleteTodo(id){
    try{
        await request(`${BASE_URL}/${id}`, {
            method: "DELETE"
        });
    } catch(error){
        console.error(error.message);
        throw error;
    };
};