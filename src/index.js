import "./assets/styles.css"
import 'material-icons/iconfont/material-icons.css';

import { Sidebar } from "./modules/sidebar.js";
import { storage } from "./modules/storage.js";

class Index {
    constructor() {
        this.bodyElement = document.querySelector("body");
        this.projectList = storage.retrieveFromLocalStorage();
        this.projectDiv;

        this.sidebar = new Sidebar(this.projectList);
        this.openSidebarIcon;
    }

    createToDoForm() {
        // Dialog & Form
        const dialog = document.createElement("dialog");
        dialog.id = "to-do-creator";

        const dialogWrapper = document.createElement("div");

        const form = document.createElement("form");
        form.setAttribute("action", "");
        form.setAttribute("method", "dialog");
        form.setAttribute("name", "to-do-creator");

        // Title input
        const titleLabel = document.createElement("label");
        titleLabel.setAttribute("for", "title");
        titleLabel.textContent = "Title";
        const titleInput = document.createElement("input");
        titleInput.type = "text";
        titleInput.name = "title";
        titleInput.id = "title";
        titleInput.required = true;
        form.appendChild(titleLabel);
        form.appendChild(titleInput);

        // Description textarea
        const descLabel = document.createElement("label");
        descLabel.setAttribute("for", "description");
        descLabel.textContent = "Description";
        const descTextarea = document.createElement("textarea");
        descTextarea.name = "description";
        descTextarea.id = "description";
        descTextarea.rows = 3;
        form.appendChild(descLabel);
        form.appendChild(descTextarea);

        // Priority select
        const priorityLabel = document.createElement("label");
        priorityLabel.setAttribute("for", "priority");
        priorityLabel.textContent = "Priority";
        const prioritySelect = document.createElement("select");
        prioritySelect.name = "priority";
        prioritySelect.id = "priority";

        const optHigh = document.createElement("option");
        optHigh.value = "high";
        optHigh.textContent = "High";
        const optMedium = document.createElement("option");
        optMedium.value = "medium";
        optMedium.textContent = "Medium";
        const optLow = document.createElement("option");
        optLow.value = "low";
        optLow.textContent = "Low";

        prioritySelect.appendChild(optHigh);
        prioritySelect.appendChild(optMedium);
        prioritySelect.appendChild(optLow);
        form.appendChild(priorityLabel);
        form.appendChild(prioritySelect);

        // Due Date input
        const dateLabel = document.createElement("label");
        dateLabel.setAttribute("for", "due-date");
        dateLabel.textContent = "Due Date";
        const dateInput = document.createElement("input");
        dateInput.type = "date";
        dateInput.name = "due-date";
        dateInput.id = "due-date";
        form.appendChild(dateLabel);
        form.appendChild(dateInput);

        const checkbox = document.createElement("input");
        checkbox.setAttribute("type", "checkbox");
        checkbox.id = "completed";
        checkbox.name = "completed";

        const checkboxLabel = document.createElement("label");
        checkboxLabel.setAttribute("for", "completed")
        checkboxLabel.textContent = "ToDo Completed"

        const checkboxGroup = document.createElement("div");
        checkboxGroup.classList.add("checkbox-group");
        checkboxGroup.appendChild(checkbox);
        checkboxGroup.appendChild(checkboxLabel);
        form.appendChild(checkboxGroup)

        // Button Group
        const buttonGroup = document.createElement("div");
        buttonGroup.classList.add("button-group");

        const createBtn = document.createElement("button");
        createBtn.classList.add("clickable");
        createBtn.value = "save";
        createBtn.textContent = "Create";

        const cancelBtn = document.createElement("button");
        cancelBtn.classList.add("clickable");
        cancelBtn.value = "cancel";
        cancelBtn.setAttribute("formnovalidate", "");
        cancelBtn.textContent = "Cancel";

        buttonGroup.appendChild(createBtn);
        buttonGroup.appendChild(cancelBtn);
        form.appendChild(buttonGroup);

        dialogWrapper.appendChild(form);
        dialog.appendChild(dialogWrapper);

        return dialog;
    }

    createOpenSidebarIcon() {
        this.openSidebarIcon = document.createElement("span");
        this.openSidebarIcon.classList.add("material-icons-outlined", "clickable");
        this.openSidebarIcon.textContent = "arrow_forward_ios";
        this.openSidebarIcon.id = "open-sideboard-icon"
        this.openSidebarIcon.addEventListener('click', () => this.sidebar.showSidebar());
    }

    initialiseProjectDiv() {
        var project = this.projectList[0];

        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project-div");

        // Icon
        this.createOpenSidebarIcon();
        projectDiv.appendChild(this.openSidebarIcon);

        // Heading
        const heading = document.createElement("h1");
        heading.textContent = "To Do List";
        projectDiv.appendChild(heading);

        const subHeading = document.createElement("h2");
        subHeading.textContent = project.projectTitle;
        subHeading.id = "project-title";
        projectDiv.appendChild(subHeading);

        const toDoDiv = document.createElement("div");
        toDoDiv.classList.add("to-do-list");
        projectDiv.appendChild(toDoDiv);

        const completedToDoDiv = document.createElement("div");
        completedToDoDiv.classList.add("to-do-list", "completed");
        projectDiv.appendChild(completedToDoDiv);

        // Add To Do Button
        const addButton = document.createElement("button");
        addButton.classList.add("clickable");
        addButton.setAttribute("command", "show-modal");
        addButton.setAttribute("commandfor", "to-do-creator");
        addButton.textContent = "Add To Do";
        projectDiv.appendChild(addButton);

        const dialog = this.createToDoForm();
        dialog.addEventListener('close', () => (this.sidebar.currentProject ?? project).createToDo(dialog));
        projectDiv.appendChild(dialog);

        this.projectDiv = projectDiv;
    }

    setHome() {
        this.sidebar.createSidebar();
        this.bodyElement.appendChild(this.sidebar.sidebarDiv);

        this.initialiseProjectDiv();
        this.bodyElement.appendChild(this.projectDiv);

        this.sidebar.currentProject.printToDoList();
    }
}

const index = new Index();
index.setHome();