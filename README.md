# Task_manager2
# Task Manager

A simple Task Manager application built using React.js. It allows users to add tasks, mark tasks as completed, and delete tasks through a clean and beginner-friendly interface.

## Features

- Add new tasks.
- Mark tasks as completed.
- Undo completed tasks.
- Delete tasks.
- Display total, completed, and pending task counts.
- Basic input validation to prevent empty tasks.
- Responsive user interface.

## Tech Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Language:** JavaScript
- **Styling:** CSS

## Project Structure

```text
task-manager/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the project folder

```bash
cd task-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal, usually:


## How It Works

- Users enter a task in the input field.
- Clicking **Add Task** adds it to the task list.
- Clicking **Complete** marks a task as completed.
- Clicking **Undo** changes it back to pending.
- Clicking **Delete** removes the task.
- Task counts update automatically when tasks are added, completed, or deleted.

## Current Limitations

- Tasks are stored in React component state.
- Tasks are not permanently saved.
- Data is lost when the page is refreshed.
- No backend API or database is currently connected.


