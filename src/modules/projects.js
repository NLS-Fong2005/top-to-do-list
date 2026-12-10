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
}