export class Task {
  constructor(project, data) {
    this.taskId = project.tasks.length;
    this.taskName = data.taskName;
    this.taskDescription = data.taskDescription;
    this.taskDeadline = data.taskDeadline;
    this.importance = data.taskImportance;
    this.creationDate = Date.now();
    this.taskCompletion = false;
  }
}

export let currentProjectId = null;

export const projectList = [];

export class Project {
  
  constructor(data) {
    let id = 0;
    if (projectList.length != 0){
      id = projectList[projectList.length - 1].projectId + 1;
    }

    this.projectId = id;
    this.projectName = data.projectName;
    this.projectDescription = data.projectDescription;
    this.deadline = data.projectDeadline;
    this.creationDate = Date.now;
    this.tasks = [];
  }


}


export function addProject(data){
    const newProject = new Project(data);
    projectList.push(newProject);
    console.log("ADDED", newProject);
    
}
export function addTask(projectId, data) {
  const project = projectList.find(p => p.projectId === projectId);
  if (!project) return;

  const newTask = new Task(project, data);
  project.tasks.push(newTask);

  console.log("TASK ADDED:", newTask);
}


export function buildDashboard(mainDiv){
    mainDiv.innerHTML = '';
    const mainProjectDiv = document.createElement('div');
    mainProjectDiv.classList.add('main-project-div');
    projectList.forEach(project => {
        const projectDiv = document.createElement('div');
        const projectName = document.createElement('h2');
        projectName.textContent = project.projectId + ". " + project.projectName;
        const projectDescription = document.createElement('p');
        projectDescription.textContent=project.projectDescription;
        const projectDeadline = document.createElement('p');
        projectDeadline.textContent=project.deadline;

        projectDiv.append(projectName, projectDescription, projectDeadline);
        projectDiv.classList.add("project-div");  

        projectDiv.addEventListener("click", () => openProject(project.projectId, mainProjectDiv, mainDiv));
        mainProjectDiv.append(projectDiv);
    });
    mainDiv.append(mainProjectDiv);
}

export function reloadProject(projectId, mainDiv){
  const mainProjectDiv = document.createElement('div');
  mainProjectDiv.classList.add('main-project-div');

    currentProjectId= projectId;
  const returnButton = document.createElement('button');
  returnButton.textContent = "Return";
  returnButton.addEventListener('click', ()=> buildDashboard(mainDiv));
  mainProjectDiv.innerHTML = '';
  mainProjectDiv.append(returnButton);

  const project = projectList.find(p => p.projectId === projectId);
  const projectHeader = document.createElement('header');
  

  const projectName = document.createElement('h2');
  projectName.textContent = project.projectId + ". " + project.projectName;
  const projectDescription = document.createElement('p');
  projectDescription.textContent=project.projectDescription;
  const projectDeadline = document.createElement('p');
  projectDeadline.textContent=project.deadline;

  projectHeader.append(projectName, projectDescription, projectDeadline);
  const mainTaskDiv = document.createElement('div');
  mainTaskDiv.classList.add('main-task-div');
  
  project.tasks.forEach(task => {
    const taskDiv = document.createElement('div');
    const taskName = document.createElement('h2');
    taskName.textContent = task.taskId + ". " + task.taskName;
    const taskDeadline = document.createElement('p');
    taskDeadline.textContent=task.taskDeadline;

    const deleteTaskButton = document.createElement('button');
    deleteTaskButton.textContent = 'Delete';
    deleteTaskButton.addEventListener('click', () => deleteTask(project, taskDiv, task));

    taskDiv.append(taskName, taskDeadline, deleteTaskButton);
    taskDiv.classList.add("task-div");  


    taskDiv.addEventListener("click", () => expand(taskDiv, task, project));


    mainTaskDiv.append(taskDiv);    
  });

  const newTaskButton = document.createElement('button');
  newTaskButton.textContent = 'New Task';
  newTaskButton.id = "openTaskModal";
  newTaskButton.addEventListener("click", () => {
    createTaskModal(project, mainDiv);
  });
  mainProjectDiv.append(projectHeader, mainTaskDiv, newTaskButton);
  mainDiv.append(mainProjectDiv);

}

function openProject(projectId, mainProjectDiv, mainDiv){
  currentProjectId= projectId;
  const returnButton = document.createElement('button');
  returnButton.textContent = "Return";
  returnButton.addEventListener('click', ()=> buildDashboard(mainDiv));
  mainProjectDiv.innerHTML = '';
  mainProjectDiv.append(returnButton);

  const project = projectList.find(p => p.projectId === projectId);
  const projectHeader = document.createElement('header');
  

  const projectName = document.createElement('h2');
  projectName.textContent = project.projectId + ". " + project.projectName;
  const projectDescription = document.createElement('p');
  projectDescription.textContent=project.projectDescription;
  const projectDeadline = document.createElement('p');
  projectDeadline.textContent=project.deadline;

  projectHeader.append(projectName, projectDescription, projectDeadline);
  const mainTaskDiv = document.createElement('div');
  mainTaskDiv.classList.add('main-task-div');
  
  project.tasks.forEach(task => {
    const taskDiv = document.createElement('div');
    const taskName = document.createElement('h2');
    taskName.textContent = task.taskId + ". " + task.taskName;
    const taskDeadline = document.createElement('p');
    taskDeadline.textContent=task.taskDeadline;
    const deleteTaskButton = document.createElement('button');
    deleteTaskButton.textContent = 'Delete';
    deleteTaskButton.addEventListener('click', () => deleteTask(project, taskDiv, task));

    taskDiv.append(taskName, taskDeadline, deleteTaskButton);
    taskDiv.classList.add("task-div");  

    taskDiv.addEventListener("click", () => expand(taskDiv, task, project));
    mainTaskDiv.append(taskDiv);    
  });

  const newTaskButton = document.createElement('button');
  newTaskButton.textContent = 'New Task';
  newTaskButton.id = "openTaskModal";
  newTaskButton.addEventListener("click", () => {
    createTaskModal(project, mainDiv);
  });

  mainProjectDiv.append(projectHeader, mainTaskDiv, newTaskButton);

}

let onTaskSubmit = null;

export function setTaskSubmitHandler(handler) {
  onTaskSubmit = handler;
}


function createTaskModal(project, mainDiv) {
  console.log("EE");

  const modal = document.createElement('div');
  modal.className = 'modal';

  const content = document.createElement('div');
  content.className = 'modal-content';

  content.innerHTML = `
    <span class="close">&times;</span>
    <h2>New Task</h2>

    <label>Task Name</label>
    <input type="text" id="taskName" required />

    <label>Task Description</label>
    <input type="text" id="taskDescription" required />

    <label>Deadline</label>
    <input type="date" id="taskDeadline" required />

    <label>Importance</label>
    <select id="taskImportance">
      <option value="high" selected>High</option>
      <option value="medium">Medium</option>
      <option value="low">Low</option>
    </select>

    <button type="button" id="submitTaskInput">Submit</button>
  `;

  modal.appendChild(content);
  modal.style.display = "block";

  mainDiv.appendChild(modal);
  console.log(modal);
    content.querySelector(".close").addEventListener("click", () => modal.remove());

  content.querySelector("#submitTaskInput").addEventListener("click", () => {
    if (!onTaskSubmit) return;

    const data = {
      taskName: content.querySelector("#taskName").value,
      taskDescription: content.querySelector("#taskDescription").value,
      taskDeadline: content.querySelector("#taskDeadline").value,
      taskImportance: content.querySelector("#taskImportance").value
    };

    onTaskSubmit(data);
    modal.remove();
  });
}

function expand(taskDiv, task, project){
  console.log(task);
  const taskDescription = document.createElement('p');
  taskDescription.textContent=task.taskDescription;
  const taskCompletion = document.createElement('p');
  taskCompletion.textContent=task.taskCompletion;
  taskDiv.appendChild(taskDescription, taskCompletion);

  taskDiv.addEventListener('click', () => unexpand(taskDiv, task, project));

}
function unexpand(taskDiv, task, project){
  taskDiv.innerHTML = '';
  const taskName = document.createElement('h2');
    taskName.textContent = task.taskId + ". " + task.taskName;
    const taskDeadline = document.createElement('p');
    taskDeadline.textContent=task.taskDeadline;
    const deleteTaskButton = document.createElement('button');
    deleteTaskButton.textContent = 'Delete';
    deleteTaskButton.addEventListener('click', () => deleteTask(project, taskDiv, task));

    taskDiv.append(taskName, taskDeadline, deleteTaskButton);

    taskDiv.addEventListener("click", () => expand(taskDiv, task, project));
}

function deleteTask(project, taskDiv, task) {
  const index = project.tasks.findIndex(t => t.taskId === task.taskId);
  if (index === -1) return;

  project.tasks.splice(index, 1);

  taskDiv.remove();
  saveProjects();
}

function saveProjects() {
    localStorage.setItem('projectList', JSON.stringify(projectList));
}
