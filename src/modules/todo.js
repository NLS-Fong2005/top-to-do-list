export class ToDo {
    constructor(title, description, priority, dueDate, completed) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.dueDate = dueDate;
        this.completed = completed;
    }

    createToDoForm() {
        // Dialog & Form
        const dialog = document.createElement("dialog");
        dialog.id = "to-do-window";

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
        titleInput.value = this.title;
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
        descTextarea.value = this.description;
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
        prioritySelect.value = this.priority;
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
        dateInput.value = this.dueDate;
        form.appendChild(dateLabel);
        form.appendChild(dateInput);

        const checkbox = document.createElement("input");
        checkbox.setAttribute("type", "checkbox");
        checkbox.id = "completed";
        checkbox.name = "completed";
        checkbox.checked = this.completed;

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
        createBtn.textContent = "Save";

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

    viewToDo(onSave) {
        const projectDiv = document.querySelector(".project-div");
        const dialog = this.createToDoForm();

        projectDiv.appendChild(dialog);

        dialog.addEventListener("close", () => {
            if (dialog.returnValue === "save") {
                const fields = dialog.querySelector("form").elements;
                this.title = fields.title.value;
                this.description = fields.description.value;
                this.priority = fields.priority.value;
                this.dueDate = fields["due-date"].value;
                this.completed = fields.completed.checked;
                onSave();
            }
            dialog.remove();
        });

        dialog.showModal();
    }
}