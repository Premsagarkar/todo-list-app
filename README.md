<div align="center">

# 📝 Minimalist Todo List

A clean, responsive, and lightweight task management web application built with vanilla HTML5, CSS3, and modern JavaScript.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/Premsagarkar/todo-list-app/pulls)

</div>

---

## 📌 Overview

The **Minimalist Todo List** is a fast, dependency-free web application designed to help users track and manage daily tasks efficiently. Featuring a centered card layout, responsive flexbox structure, and clean button interactions, it provides a smooth and distraction-free user experience.

---

## ✨ Features

- ➕ **Add Tasks**: Quickly input tasks and append them to the active list using the **Add Todo** button.
- 🗑️ **Delete Tasks**: Remove individual items in real time with the dedicated **Delete** action.
- ⚡ **Dynamic DOM Updates**: Pure client-side DOM manipulation without page reloads.
- 🎯 **Event Delegation**: Efficient memory footprint using delegated event handling for dynamically generated list items.
- 🎨 **Clean & Centered UI**: Polished card design with subtle drop shadows, rounded corners, and clear visual hierarchy.
- 📱 **Responsive Design**: Adapts gracefully across desktop and mobile screens.
- 🚀 **Zero Dependencies**: Pure vanilla web standards — no heavy frameworks or external libraries required.

---

## 📸 Screenshots

### 1. Initial State
The clean starting interface ready for user task entry.

![Initial Empty State](screenshots/01-initial-state.png)

### 2. Adding Tasks
Tasks dynamically added to the list with interactive delete controls.

![Tasks Added](screenshots/02-tasks-added.png)

### 3. Task Management & Deletion
Removing completed items and queuing up new tasks seamlessly.

![Task Management](screenshots/03-task-management.png)

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure, input fields, container layout |
| **CSS3** | Modern Flexbox layout, styling, typography, hover effects |
| **JavaScript (ES6+)** | DOM manipulation, event listeners, dynamic element generation |

---

## 📂 Project Structure

```text
Todo list/
├── index.html           # Main HTML structure and markup
├── script.js            # Core logic (task creation, event listeners, deletion)
├── style.css            # Styling and layout definitions
├── .gitignore           # Git ignore rules for clean repository state
├── README.md            # Comprehensive documentation
└── screenshots/         # Application preview screenshots
    ├── 01-initial-state.png
    ├── 02-tasks-added.png
    └── 03-task-management.png
```

---

## 🚀 Getting Started

No compilation, bundler, or package installation is required. You can run the application directly in any modern web browser.

### Prerequisites

- Any modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari, Brave).

### Running Locally

#### Method 1: Direct File Opening (Simplest)
1. Clone the repository:
   ```bash
   git clone https://github.com/Premsagarkar/todo-list-app.git
   ```
2. Navigate into the project folder:
   ```bash
   cd todo-list-app
   ```
3. Open `index.html` in your default browser:
   - **Windows:** Double-click `index.html` or run:
     ```powershell
     Start-Process index.html
     ```
   - **macOS:**
     ```bash
     open index.html
     ```
   - **Linux:**
     ```bash
     xdg-open index.html
     ```

#### Method 2: Using a Lightweight Local HTTP Server (Recommended)
Running through a local server ensures consistent resource loading:

- **Using VS Code Live Server extension:**
  Right-click `index.html` and select **"Open with Live Server"**.

- **Using Python 3:**
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

- **Using Node.js (`npx serve`):**
  ```bash
  npx serve .
  ```

---

## 💡 How It Works

1. **Adding a Task**:
   - The user inputs text into `#inputValue`.
   - Clicking `.btn` triggers `addTodo()`, creating a new `<div>` containing the task title and a `.deleteBtn` button.
   - The new item is appended to `.todoLists`, and the input field is automatically cleared.

2. **Deleting a Task**:
   - A single click event listener on `.todoLists` detects clicks on `.deleteBtn` using event delegation:
     ```javascript
     if (event.target.classList.contains("deleteBtn")) {
       event.target.parentElement.remove();
     }
     ```
   - The parent task element is immediately removed from the DOM.

---

## 🔮 Roadmap / Future Enhancements

- [ ] **Enter Key Submission**: Allow pressing `Enter` to submit tasks directly from the input.
- [ ] **Input Validation**: Prevent adding empty or whitespace-only tasks.
- [ ] **Local Storage Persistence**: Save tasks to `localStorage` so they persist across page refreshes.
- [ ] **Task Completion Toggle**: Add a checkbox or strike-through style for finished tasks.
- [ ] **Task Counter**: Display active and completed task counts.
- [ ] **Edit Mode**: Enable in-place editing of existing tasks.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions or improvements:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
