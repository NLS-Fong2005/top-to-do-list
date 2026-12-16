import { Project } from "./projects.js";
import { storage } from "./storage.js";

export class Sidebar {
    constructor(projectList) {
        this.sidebarDiv = document.createElement("div");
        this._projectList = projectList;
        this.currentProject = this._projectList[0];
    }

    createSidebar() {
        const iconSpan = document.createElement("span");
        iconSpan.classList.add("material-icons-outlined", "clickable");
        iconSpan.textContent = "arrow_back_ios";
        iconSpan.addEventListener("click", () => this.hideSidebar());
        this.sidebarDiv.appendChild(iconSpan);

        if (this._projectList.length === 0) {
            this.createNewProject();
        } else {
            this._projectList.toReversed().forEach(savedProject => this.appendNewProjectToSidebar(savedProject));
        }

        const addButton = document.createElement("button");
        addButton.classList.add("clickable");
        addButton.textContent = "Create New Project";
        addButton.addEventListener('click', () => this.createNewProject())
        this.sidebarDiv.appendChild(addButton);
        this.sidebarDiv.classList.add("sidebar");
        this.sidebarDiv.classList.add("hidden");
    }

    showSidebar() {
        const openSidebarIcon = document.getElementById("open-sideboard-icon");
        openSidebarIcon.classList.add("hidden");

        this.sidebarDiv.classList.remove("hidden");
    }

    hideSidebar() {
        this.sidebarDiv.classList.add("hidden");
        const openSidebarIcon = document.getElementById("open-sideboard-icon");
        openSidebarIcon.classList.remove("hidden");
    }

    appendNewProjectToSidebar(project) {
        const projectTitle = document.createElement("h2");
        projectTitle.classList.add("clickable");
        projectTitle.textContent = project.projectTitle;
        projectTitle.addEventListener("click", () => this.changeToProject(project));

        if (this.sidebarDiv.children[1]?.tagName.toLowerCase() !== "h2") {
            this.sidebarDiv.appendChild(projectTitle);
        } else {
            const targetProject = Array.from(this.sidebarDiv.children).at(-2);
            targetProject?.after(projectTitle);
        }
    }

    createNewProject() {
        let newProject = new Project(this._projectList.length + 1);
        console.log(newProject.id);
        console.log(newProject.projectTitle);
        console.log(newProject.toDoList);

        this._projectList.push(newProject);
        storage.appendToProjectList(newProject);
        this.appendNewProjectToSidebar(newProject);
    }

    changeToProject(project) {
        this.currentProject = project;

        const subHeading = document.getElementById("project-title");
        subHeading.textContent = project.projectTitle;

        project.printToDoList();
    }
} 