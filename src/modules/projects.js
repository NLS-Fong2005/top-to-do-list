export class Project {
    constructor(projectNumber) {
        this.id = crypto.randomUUID();
        this.projectTitle = `Project ${projectNumber}`;
        this.toDoList = [];
    }
}