// Load Montserrat font
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=Montserrat&display=swap';
document.head.appendChild(link);

// Apply Montserrat font globally
document.body.style.fontFamily = "'Montserrat', sans-serif";







let undoStack = [];
let redoStack = [];







    
    // Function to check and apply border
function validateInput() {
  if (input.value.length < 1) {
    input.style.border = '2px solid red'; // Add red border if empty
  } 
else {
    input.style.border = '2px solid rgb(12, 98, 124)';  // Go back to By default border color
  }
}



document.body.style.backgroundColor = 'rgb(12, 98, 124)';

document.body.style.margin = '0px';
document.body.style.padding = '0px';
// document.body.style.display = 'flex';
// document.body.style.alignItems = 'center';        // Vertical centering
// document.body.style.justifyContent = 'center';    // Horizontal centering


const header = document.createElement('header');
header.style.height = '70px';
header.style.backgroundColor = 'rgb(88, 171, 196)';
header.style.padding = '10px'
header.style.textAlign = 'center'

const h2 = document.createElement('h2');
h2.textContent = 'My To - Do App';
h2.style.fontSize = '30px';
h2.style.color = 'rgb(12, 98, 124)'
header.appendChild(h2)

document.body.appendChild(header)


const container = document.createElement('div')
container.style.height = '70vh'
container.style.width = '56vw'
container.style.backgroundColor = 'rgb(88, 171, 196)';
container.style.marginTop = '50px';
container.style.marginLeft = 'auto';
container.style.marginRight = 'auto';
container.style.borderRadius = '10px';
// container.style.display = 'flex';
// container.style.alignItems = 'center';        // Vertical centering
// container.style.justifyContent = 'center';    // Horizontal centering

const searchBar = document.createElement('div');
searchBar.style.width = '100%';
// searchBar.style.background = 'red';
searchBar.style.flexWrap = 'wrap;'
searchBar.style.display = 'flex';
searchBar.style.alignItems = 'center';
searchBar.style.justifyContent = 'center';


const input = document.createElement('input');
input.type = 'text';
input.placeholder = '     Add Your Task ........';
input.style.height = '40px';
input.style.borderRadius = '10px';
input.style.width = '80%';
input.style.margin = '7px';
input.style.background = 'rgb(189, 211, 218)';
input.style.border = 'none';
input.style.fontSize = '20px';
input.style.color = 'rgb(12, 98, 124)';
 input.style.border = '2px solid rgb(12, 98, 124)';





function saveState() {
  const tasks = Array.from(addItems.children).map(item => item.firstChild.textContent);
  undoStack.push([...tasks]);
  redoStack = []; // Clear redo history on new action
}

function renderTasks(tasksArray) {
  addItems.innerHTML = '';
  tasksArray.forEach(taskText => {
    createTodoItem(taskText); // Your reusable function to build a task DOM node
  });
}











const addBtn = document.createElement('button');
addBtn.textContent = 'Add';
addBtn.style.height = '40px';
addBtn.style.width = '15%';
addBtn.style.borderRadius = '10px';
addBtn.style.border = 'none';
addBtn.style.fontSize = '20px';
addBtn.style.color = 'white';
addBtn.style.fontWeight = 'bold';
addBtn.style.background = 'rgb(12, 98, 124)';
addBtn.style.margin = '7px';
addBtn.style.cursor = 'pointer';







const undoBtn = document.createElement('button');
undoBtn.textContent = 'Undo';
undoBtn.style.margin = '7px';
undoBtn.style.padding = '7px 15px';
undoBtn.style.cursor = 'pointer';
undoBtn.style.fontWeight = 'bold';
undoBtn.style.background = 'orange';
undoBtn.style.color = 'white';
undoBtn.style.border = 'none';
undoBtn.style.borderRadius = '8px';

const redoBtn = document.createElement('button');
redoBtn.textContent = 'Redo';
redoBtn.style.margin = '7px';
redoBtn.style.padding = '7px 15px';
redoBtn.style.cursor = 'pointer';
redoBtn.style.fontWeight = 'bold';
redoBtn.style.background = 'green';
redoBtn.style.color = 'white';
redoBtn.style.border = 'none';
redoBtn.style.borderRadius = '8px';

// Append these to searchBar
searchBar.appendChild(undoBtn);
searchBar.appendChild(redoBtn);












searchBar.appendChild(input);
searchBar.appendChild(addBtn);
container.appendChild(searchBar);



const addItems = document.createElement('div');
addItems.style.maxHeight = '55vh';
// addItems.style.border ='2px solid black';
addItems.style.margin = '10px';
// “Show the scrollbar only if the content is taller than the container.”
addItems.style.overflowY = 'auto';        // Enable vertical scrolling


// 1. -------------------------------------------------Load from localStorage--------------------------------------------------
let todos = JSON.parse(localStorage.getItem('todos')) || [];
renderTodosFromStorage();

function renderTodosFromStorage() {
  todos.forEach(task => {
    createTodoItem(task);
  });
}

// 2. -----------------------------------------Save to localStorage-----------------------------------------------------
function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}





addBtn.addEventListener('click', () => {
  const taskValue = input.value.trim();
  
  if (taskValue.length > 1) {
    undoStack.push([...Array.from(addItems.children)].map(item => item.firstChild.textContent));
    redoStack = []; // Clear redo path on new add

    saveState(); // <-- Add this line
    createTodoItem(taskValue);
    todos.push(taskValue);
    saveToLocalStorage();
    validateInput();
    input.value = '';
  } else {
    validateInput();
     // Optionally also check on blur (when user clicks away)
    // input.addEventListener('blur', validateInput);   
  }
});







undoBtn.addEventListener('click', () => {
  if (undoStack.length > 0) {
    // Save current state to redoStack
    const currentTasks = [...addItems.children].map(item => item.firstChild.textContent);
    redoStack.push([...currentTasks]);

    // Restore previous state from undoStack
    const previousTasks = undoStack.pop();
    renderTasks(previousTasks);

    // Save all stacks to localStorage
    localStorage.setItem('tasks', JSON.stringify(previousTasks));
    localStorage.setItem('undoStack', JSON.stringify(undoStack));
    localStorage.setItem('redoStack', JSON.stringify(redoStack));
  }
});
 




redoBtn.addEventListener('click', () => {
  if (redoStack.length > 0) {
    // Save current state to undoStack
    const currentTasks = [...addItems.children].map(item => item.firstChild.textContent);
    undoStack.push([...currentTasks]);

    // Restore next state from redoStack
    const nextTasks = redoStack.pop();
    renderTasks(nextTasks);

    // Save all stacks to localStorage
    localStorage.setItem('tasks', JSON.stringify(nextTasks));
    localStorage.setItem('undoStack', JSON.stringify(undoStack));
    localStorage.setItem('redoStack', JSON.stringify(redoStack));
  }
});













// This modular function will reduce repetition and handle item creation, delete, edit, and UI updates:

function createTodoItem(taskText) {
  const left = document.createElement('div');
  left.textContent = taskText;
  left.style.display = 'flex';
  left.style.alignItems = 'center';

  const item = document.createElement('div');
  item.style.width = '95%';
  item.style.height = '5vh';
  item.style.marginTop = '5px';
  item.style.border = '2px solid rgb(12, 98, 124)';
  item.style.fontSize = '17px';
  item.style.fontWeight = 'bold';
  item.style.display = 'flex';
  item.style.alignItems = 'center';
  item.style.justifyContent = 'space-between';
  item.style.padding = '0 12px';
  item.style.borderRadius = '5px';
  item.style.color = 'rgb(12, 98, 124)';

  const right = document.createElement('div');
  right.style.display = 'flex';
  right.style.alignItems = 'center';
  right.style.gap = '15px';

  const closeBtn = document.createElement('div');
  closeBtn.innerHTML = '<span class="material-symbols-sharp">close</span>';
  closeBtn.style.color = 'rgb(12, 98, 124)';
  closeBtn.style.cursor = 'pointer';

  closeBtn.addEventListener('click', () => {
    saveState(); // <-- Add this line
    item.remove();
    todos = todos.filter(t => t !== taskText);
    saveToLocalStorage();
  });

  const editBtn = document.createElement('div');
  editBtn.innerHTML = '<span class="material-symbols-sharp">edit_note</span>';
  editBtn.style.cursor = 'pointer';
  editBtn.style.color = 'rgb(12, 98, 124)';

  editBtn.addEventListener('click', () => {
    saveState(); // <-- Add this line
    input.value = taskText;
    item.remove();
    todos = todos.filter(t => t !== taskText);
    saveToLocalStorage();
  });

  right.appendChild(closeBtn);
  right.appendChild(editBtn);

  item.appendChild(left);
  item.appendChild(right);
  addItems.appendChild(item);
}




container.appendChild(addItems);

document.body.appendChild(container);






// 🔁 Reason why Undo/Redo doesn’t work after refresh:
// Your current implementation stores only the tasks in localStorage, but not the undo/redo history (i.e., undoStack and redoStack). So after a page reload, those stacks are empty, and Undo/Redo can’t operate on the previous state.