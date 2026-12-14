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
            let completed = document.forms['to-do-creator']['completed'].value;

            let toDo = new ToDo(
                title=title,
                description=description,
                priority=priority,
                dueDate=dueDate,
                completed=completed
            )

            console.log(toDo);
        } 

        document.querySelector('form').reset();
    }
}