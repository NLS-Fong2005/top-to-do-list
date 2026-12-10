class Sidebar {
    constructor() {
        this.sidebarDiv = document.createElement("div");
    }

    createSidebar() {
        const iconSpan = document.createElement("span");
        iconSpan.classList.add("material-icons-outlined", "clickable");
        iconSpan.textContent = "arrow_back_ios";
        this.sidebarDiv.appendChild(iconSpan);

        const projectTitle = document.createElement("h2");
        projectTitle.classList.add("clickable");
        projectTitle.textContent = "Project 1";
        this.sidebarDiv.appendChild(projectTitle);

        const addButton = document.createElement("button");
        addButton.classList.add("clickable");
        addButton.textContent = "Create New Project";
        this.sidebarDiv.appendChild(addButton);
    }

    showSidebar(iconSpan) {
        const newIcon = iconSpan;
        newIcon.classList.add("hidden");

        iconSpan.replaceWith(newIcon);
    }

    hideSidebar() {

    }
} 

export const sidebar = new Sidebar();