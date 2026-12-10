import { Project } from "./projects.js";
class Sidebar {
    constructor() {
        this.sidebarDiv = document.createElement("div");
        this.projectList = [];

        this.createNewProject();
    }

    createSidebar() {
        const iconSpan = document.createElement("span");
        iconSpan.classList.add("material-icons-outlined", "clickable");
        iconSpan.textContent = "arrow_back_ios";
        iconSpan.addEventListener("click", () => this.hideSidebar());
        this.sidebarDiv.appendChild(iconSpan);

        this.projectList.forEach(
            (project) => this.appendNewProjectToSidebar(project)
        );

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
        this.sidebarDiv.appendChild(projectTitle);
    }

    createNewProject() {
        let newProject = new Project(this.projectList.length + 1);
        console.log(newProject.id);
        console.log(newProject.projectTitle);
        console.log(newProject.toDoList);

        this.projectList.push(newProject);
    }
} 

export const sidebar = new Sidebar();