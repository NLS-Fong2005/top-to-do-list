class Sidebar {
    constructor() {
        this.sidebarDiv = document.createElement("div");
    }

    createSidebar() {
        const iconSpan = document.createElement("span");
        iconSpan.classList.add("material-icons-outlined", "clickable");
        iconSpan.textContent = "arrow_back_ios";
        iconSpan.addEventListener("click", () => this.hideSidebar());
        this.sidebarDiv.appendChild(iconSpan);

        const projectTitle = document.createElement("h2");
        projectTitle.classList.add("clickable");
        projectTitle.textContent = "Project 1";
        this.sidebarDiv.appendChild(projectTitle);

        const addButton = document.createElement("button");
        addButton.classList.add("clickable");
        addButton.textContent = "Create New Project";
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
} 

export const sidebar = new Sidebar();