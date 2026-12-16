import { Project } from "./projects.js";

class Storage {
    constructor() {
        this.projectListKey = "projectList";
        this.createProjectListLocally();

    }

    createProjectListLocally() {
        if (localStorage.getItem(this.projectListKey) !== null) {
            console.log("Key exists!");
        } else {
            console.log("Key does not exist.");
            localStorage.setItem(this.projectListKey, JSON.stringify([]));
        }
    }

    appendToProjectList(project) {
        const savedProjectList = JSON.parse(localStorage.getItem(this.projectListKey));

        const hasProject = savedProjectList.some(savedProjects => savedProjects.projectTitle === project.projectTitle);

        if (!hasProject) {
            savedProjectList.push(project);
            localStorage.setItem(this.projectListKey, JSON.stringify(savedProjectList))
        }

        return;
    }

    retrieveFromLocalStorage() {
        const saved = JSON.parse(localStorage.getItem(this.projectListKey)) ?? [];
        return saved.map(data => Object.assign(new Project(0), data));
    }
}

export const storage = new Storage();