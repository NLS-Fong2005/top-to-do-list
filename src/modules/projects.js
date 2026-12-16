import { storage } from "./storage.js";
import { ToDo } from "./todo.js";

export class Project {
    constructor(projectNumber) {
        this.id = crypto.randomUUID();
        this.projectTitle = `Project ${projectNumber}`;
        this._toDoList = [];
    }

    get toDoList() {
        return this._toDoList;
    }

    set toDoList(newToDoList) {
        this._toDoList = newToDoList;
    }

    createToDo(dialog) {
        if (dialog.returnValue === 'save') {
            let title = document.forms['to-do-creator']['title'].value;
            let description = document.forms['to-do-creator']['description'].value;
            let priority = document.forms['to-do-creator']['priority'].value;
            let dueDate = document.forms['to-do-creator']['due-date'].value;
            let completed = document.forms['to-do-creator']['completed'].checked;

            let toDo = new ToDo(
                title=title,
                description=description,
                priority=priority,
                dueDate=dueDate,
                completed=completed,
            )

            this._toDoList.push(toDo);
            storage.saveProject(this);
            this.printToDoList();
        } 

        document.querySelector('form').reset();
    }

    printToDoList() {
        const toDoListDiv = document.querySelector(".to-do-list");
        toDoListDiv.replaceChildren();

        const completedToDoListDiv = document.querySelector(".to-do-list.completed");
        completedToDoListDiv.replaceChildren();
        
        this._toDoList.forEach((toDoObject) => {
            const toDoListItem = this.createToDoDiv(toDoObject);
            if (toDoObject.completed) {
                completedToDoListDiv.appendChild(toDoListItem);
            }
            else {
                toDoListDiv.appendChild(toDoListItem);
            }
        })

    }

    createToDoDiv(toDoObject) {
        const div = document.createElement("div");
        div.classList.add("todo-list-item");

        const para = document.createElement("p");
        para.classList.add("clickable");
        para.textContent = `> ${toDoObject.title}`;
        para.addEventListener("click", () => toDoObject.viewToDo(() => {
            storage.saveProject(this);
            this.printToDoList();
        }));

        const span = document.createElement("span");
        span.classList.add("material-icons-outlined", "clickable");
        span.textContent = "delete";
        span.addEventListener("click", () => this.deleteToDo(toDoObject.id))

        div.appendChild(para);
        div.appendChild(span);

        return div;
    }

    deleteToDo(toDoId) {
        this._toDoList = this._toDoList.filter((todo) => todo.id !== toDoId);
        storage.saveProject(this);
        this.printToDoList();
    }
}