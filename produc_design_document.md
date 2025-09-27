This final document integrates all your requirements, including the reusability library, JSON serialization, and the custom debugging mode, providing a complete Product Design Document in Markdown format.

---

# Product Design Document: Node Workflow Editor (Code Name: Flux) 🚀

| Section | Description |
| :--- | :--- |
| **Product Goal** | To provide software developers with an intuitive visual tool for creating parallelizable, local-machine task automation workflows that generate highly reliable, executable Python code. |
| **Target Audience** | Software Developers, DevOps Engineers, and System Administrators for local machine task automation. |
| **Status** | **Final** |
| **Date** | September 26, 2025 |

---

## 1. Goals & Success Metrics

### 1.1 Goals

1.  **Developer Efficiency:** Allow a developer to create complex automation workflows faster than writing the equivalent boilerplate Python code manually.
2.  **Robust Execution:** Generate highly reliable, thread-safe Python code that correctly manages parallel execution and data dependencies.
3.  **Portability & Reusability:** Enable easy sharing of workflows via JSON serialization and promote code reuse through a comprehensive Node Library.

### 1.2 Success Metrics

* **Workflow Creation Time:** 80% of target workflows are created in the editor in under 15 minutes.
* **Execution Success Rate:** Generated Python code runs to completion without deadlock or data race errors in 99% of test cases.
* **Library Usage:** At least 50% of new workflows utilize custom nodes saved to the User Node Library.

---

## 2. Core Features & Specifications (Editor UI/UX)

### 2.1 Node Types and Core Logic

| Node Type | Purpose | Connection Rules | Execution Trigger |
| :--- | :--- | :--- | :--- |
| **Precondition Node** | Acts as a workflow entry point or trigger (e.g., timer, file watcher). | **Outputs only.** No input ports. | Initiates the first wave of execution threads. |
| **Logic Node** | Encapsulates a specific, user-defined task or logic unit (e.g., API call, data transformation). | **Inputs and Outputs.** Must have at least one of each. | Triggered when all inputs have arrived (Production Mode) or manually by the user (Debug Mode). |

### 2.2 Editor Interaction

| Feature | Specification |
| :--- | :--- |
| **Canvas** | Standard graph editor with **infinite panning and zooming** (e.g., using technologies like React Flow or similar canvas libraries). Nodes are drag-and-drop. |
| **Connections** | **Strict Type Enforcement:** A connection is only possible if the Output port's type is included in the Input port's **acceptable types list**. Data flow visualization should be clear. |
| **Node Creation** | Dedicated palette or context menu access to both **Base Nodes** (Precondition/Logic) and the **User Node Library**. |
| **Node Inspector** | A sidebar panel that appears upon selection for configuration editing. |

### 2.3 Port & Node Customization (Inspector)

The Inspector must allow complete control over the node's interface:

| Customization Target | Editable Properties | Data Types |
| :--- | :--- | :--- |
| **Node Properties** | **Name, Color**, and **Log Level** (DEBUG, INFO, etc.). | String, Hex Code, Enum. |
| **Input Ports** | **Name, Description Text, List of Acceptable Data Types** (e.g., `["str", "dict"]`), and **Persistence Flag** (`Keep Data After Execution`). | String, Array of Strings, Boolean. |
| **Output Ports** | **Name, Description Text, Data Type** (must be a single, defined type). | String. |

---

## 3. Data Types and Integrity

### 3.1 Supported Data Types

The system must support explicit typing for:

* **Primitives:** `str`, `int`, `float`, `bool`, `NoneType`.
* **Complex:** `dict` (used for arbitrary structured data like JSON payloads).

### 3.2 Input Data Persistence

Input ports must store received data until the node is executed. The **Persistence Flag** dictates:

* **`False` (Default):** Input data is cleared after the node successfully executes.
* **`True`:** Input data is kept after execution, allowing it to contribute to subsequent executions if the node is triggered again by a different input (important for complex flow patterns).

---

## 4. Execution Model and Generated Code

### 4.1 Generated Code Structure

1.  **Node Script Template (Class-Based):**
    * Each Logic Node generates a dedicated Python file (e.g., `node_uuid_123.py`) containing a single class (e.g., `NodeClass_uuid_123`).
    * This class must implement an `__init__(self, **config)` method to receive runtime parameters and an `execute(self, input_data)` method for the core logic.
2.  **Workflow Orchestrator (Function-Based):**
    * A single `workflow_name.py` file is generated.
    * This file instantiates all Node classes and defines the execution flow logic.
    * It handles configuration loading from the external `config.json` file.

### 4.2 Concurrency and Triggering (Production Mode)

* **Input Handling:** A Logic Node must only execute when **data has arrived for all connected input ports**. The orchestrator manages this dependency checking.
* **Parallelism (Outputs):** Connections from an Output port must **spawn a new Thread** (preferred) or Process to pass data to downstream inputs.
* **Joining (Inputs):** When a node has multiple incoming connections, the orchestrated threads **must join** at the receiving node. The node's execution is triggered **only by the arrival of the final required input.**

---

## 5. Custom Debugging Mode

This mode transforms the workflow into an interactive step-through environment.

1.  **Mode Activation:** A clear toggle button (e.g., "Start Debug") in the editor switches the execution model.
2.  **Execution Pause:** When a Logic Node receives all its required inputs, it enters a **"Ready" state** and **pauses execution** instead of automatically proceeding.
3.  **Visual Feedback:**
    * The node visually highlights its **"Ready" status**.
    * Input ports that have successfully received data are visually highlighted, signaling data availability.
4.  **Data Inspection:** Clicking the "Ready" node must open a **Debug Inspector** allowing the user to view the **actual data payload** for each received input.
5.  **Manual Trigger:** Execution proceeds **only when the user clicks an "Execute Node" button** in the Debug Inspector. This manually triggers the node's `execute()` method and releases the output threads.

---

## 6. Portability, Reusability, and Logging

### 6.1 Node Library (Reusability)

* **Save Feature:** Any configured Logic Node can be saved to a persistent **User Node Library** via a context menu option ("Save to Library...").
* **Saved Assets:** Saving a node involves persisting its current Python script file and its default configuration JSON template to the library directory.
* **Instantiation:** When a library node is used, the editor **copies** its script and config template into the current workflow's file structure to maintain self-contained projects.

### 6.2 Workflow Serialization (Portability)

The workflow definition must be serializable to a JSON file format for portability.

* **Content:** The JSON file contains the **entire graphical definition** (Nodes, Positions, Connections) and configuration parameters.
* **Code Exclusion:** **The JSON file must NOT contain any Python code.** Instead, it links to the execution logic by storing the **filename/path of the associated Python script** for each node.

### 6.3 Logging Requirements (Observability)

All generated code must adhere to strict logging standards for parallel flow debugging:

* **Dynamic Level:** The node's user-defined log level (set in the Inspector and passed via `config.json`) controls its output verbosity.
* **Structured Output:** Every log entry must include:
    * **Timestamp** and **Log Level**.
    * **Node Name/ID** (Instance identifier).
    * **Thread/Process ID** (Essential for concurrency debugging).
    * **Filename and Line Number** (e.g., `my_logic_node.py:45`).
    * **Log Message**.