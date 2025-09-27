
# NodeGuiPython

This repository contains a full-stack application managed as a monorepo using **Yarn Workspaces**.

The project consists of two main packages:

  * **`packages/server`**: A Python backend using **FastAPI** for API services, managed with a virtual environment (`.venv`).
  * **`packages/client`**: A frontend application using **React, Vite, and TypeScript**, styled with **Tailwind CSS**.

-----

## 💻 Prerequisites

Before running the application, ensure you have the following installed on your system:

1.  **Git**: For cloning the repository.
2.  **Node.js** (LTS recommended): Required for the frontend and Yarn.
3.  **Yarn** (v1.x Classic): Used as the primary package manager for the monorepo.
      * *To install Yarn Classic globally:* `npm install -g yarn`
4.  **Python** (3.11+ recommended): Required for the backend server.
5.  **`uv`**: The modern Python package installer and virtual environment manager (recommended over `pip` and `venv`).
      * *To install `uv` globally:* `pip install uv` (or follow official `uv` documentation).

-----

## 🚀 Getting Started

Follow these steps to clone the repository and set up both the backend and frontend environments.

### 1\. Clone the Repository

CLone the repo from Github and navigate into the project directory:


### 2\. Setup the Frontend (Node/Yarn)

From the project root directory, install all JavaScript dependencies across all workspaces.

```bash
yarn install
```

*This command installs packages for both the client and any root dependencies, respecting the workspace structure.*

### 3\. Setup the Backend (Python/uv)

The backend uses `uv` to create and manage its isolated environment.

1.  **Navigate to the server package:**
    ```bash
    cd packages/server
    ```
2.  **Create the virtual environment** (`.venv`) and install dependencies from `requirements.txt`:
    ```bash
    uv venv
    source .venv/bin/activate  # On macOS/Linux
    .\.venv\Scripts\activate   # On Windows (in PowerShell/CMD)
    uv pip install -r requirements.txt
    ```
3.  **Deactivate the environment** and return to the root:
    ```bash
    deactivate
    cd ../..
    ```

-----

## ▶️ Running the Application

The root `package.json` contains convenient scripts to run both the client and server simultaneously. You will need **two separate terminal windows** open in the project root.

### Terminal 1: Start the Backend Server

This command runs the FastAPI server with hot-reloading (via `uvicorn`):

```bash
yarn dev:server
```

  * **Expected Output:** `Uvicorn running on http://127.0.0.1:8000`
  * **Verification:** Open your browser to `http://127.0.0.1:8000/api/status` (Should return `{"status": "ok", ...}`).

### Terminal 2: Start the Frontend Client

This command starts the React/Vite development server:

```bash
yarn dev:client
```

  * **Expected Output:** `Local: http://localhost:5173/` (or similar)
  * **Verification:** Open your browser to `http://localhost:5173/` to view the running React application with the interactive React Flow canvas.

-----

## 🧹 Code Style and Linting

(Add instructions here for running linters, formatters, and tests, if applicable.)

Comming Soon...