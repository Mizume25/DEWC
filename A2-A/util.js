/**
 * Constantes
 */
const display = document.getElementById("tasques")


/**
 * Funciones Logicas
 */

/**
 * Agregar Tarea
 */
export const addTask = (tasks = [], status = [], callback) => {

    const task = prompt(`Introduzca la trea que quiera agregar`);

    if(!testTask(task)) return  alert("No se reconoce este valor como tarea")

    tasks.push(task.trim())
    status.push(false)

    callback(tasks, status)


}

/**
 * Borrar Tarea
 */
export const removeTask = (tasks = [], status = [], callback) => {

    const input = prompt(`Introduzca el id que quiera agregar`);
    const id = Number(input);

     if(!testid(tasks, id)){
        return alert(`No existe el id: ${id}`) 
    }

    tasks.splice(id, 1);
    status.splice(id, 1);
    
    callback(tasks, status)

}


/**
 * Cambiar estado tarea
 */
export const toggleTask = (tasks = [], status = [], callback) => {

    const input = prompt(`Introduzca el id de la tarea que quiera cambiar`);
    const id = Number(input);

    if(!testid(tasks, id)){
        return alert(`No existe el id: ${id}`) 
    }

    status[id] = !status[id]
    
    callback(tasks, status)

}





/**
 * Funciones para pintar
 */
export const renderTask = (position, task, status) => {

    const s = status === true ? "Completada" : "No completada";

    return (
        `
        <div class="tasca">
            <div class="item">
                <p>${position} - ${task}</p>
            </div>
            <div class="item">
                <p>${s}</p>
            </div>
        </div>
        `
    )


}


/** Mapeara el task **/
export const showTasks = (tasks = [], status = []) => {
    if (tasks.length === 0) {
        display.innerHTML = `<p> No hay tareas disponibles</p>`
    } else {
        display.innerHTML = tasks.map((t, i) => renderTask(i, t, status[i])).join("");
    }
}



function testTask (item){
    if(item === null || item === "") return false
    return true
}

function testid (arr = [], id) {
    return !isNaN(id) && id >= 0 && id < arr.length
}



