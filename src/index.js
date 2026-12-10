import "./assets/styles.css"
import 'material-icons/iconfont/material-icons.css';

class Index {
    constructor() {
        this.bodyElement = document.querySelector("body");
        this.projectDiv;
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

    initialiseProjectDiv() {
        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project-div");

        // Icon
        const iconSpan = document.createElement("span");
        iconSpan.classList.add("material-icons-outlined", "clickable");
        iconSpan.textContent = "arrow_forward_ios";
        iconSpan.addEventListener('click', () => console.log("Open Sidebar"));
        projectDiv.appendChild(iconSpan);

        // Heading
        const heading = document.createElement("h1");
        heading.textContent = "To Do List";
        projectDiv.appendChild(heading);

        const subHeading = document.createElement("h2");
        subHeading.textContent = "Project 1";
        projectDiv.appendChild(subHeading);

        // Add To Do Button
        const addBtn = document.createElement("button");
        addBtn.classList.add("clickable");
        addBtn.setAttribute("command", "show-modal");
        addBtn.setAttribute("commandfor", "to-do-creator");
        addBtn.textContent = "Add To Do";
        projectDiv.appendChild(addBtn);

        const dialog = this.createToDoForm();
        projectDiv.appendChild(dialog);

        this.projectDiv = projectDiv;
    }

    setHome() {
        this.initialiseProjectDiv();
        this.bodyElement.appendChild(this.projectDiv);
    } 
}

const index = new Index();
index.setHome();