import { showTasks , renderTask, addTask, removeTask ,toggleTask } from './util.js'
/**
 * Funciones main
 */


let tasks = [];
let status = [];

window.showTasks = () => showTasks(tasks, status);
window.addTask = () => addTask(tasks, status, window.showTasks);
window.removeTask = () => removeTask(tasks, status, window.showTasks);
window.toggleTask = () => toggleTask(tasks, status, window.showTasks);

