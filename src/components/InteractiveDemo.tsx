import { createSignal, For } from "solid-js";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function InteractiveDemo() {
  const [tasks, setTasks] = createSignal<Task[]>([
    { id: 1, text: "Test PostHog pageview tracking", completed: false },
    { id: 2, text: "Verify route pattern capture", completed: false },
    { id: 3, text: "Check localStorage persistence", completed: false },
  ]);
  const [newTaskText, setNewTaskText] = createSignal("");
  const [nextId, setNextId] = createSignal(4);

  const addTask = () => {
    const text = newTaskText().trim();
    if (text) {
      setTasks([...tasks(), { id: nextId(), text, completed: false }]);
      setNextId(nextId() + 1);
      setNewTaskText("");
    }
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks().map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks().filter((task) => task.id !== id));
  };

  return (
    <div style={{
      padding: "1.5rem",
      border: "2px solid #e67e22",
      "border-radius": "8px",
      "background-color": "#f8f9fa",
      margin: "1rem 0"
    }}>
      <h3 style={{ color: "#2c3e50", "margin-bottom": "1rem" }}>
        Interactive Todo List
      </h3>
      
      <div style={{ display: "flex", gap: "0.5rem", "margin-bottom": "1rem" }}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={newTaskText()}
          onInput={(e) => setNewTaskText(e.currentTarget.value)}
          onKeyPress={(e) => e.key === "Enter" && addTask()}
          style={{
            flex: "1",
            padding: "0.5rem",
            "font-size": "1rem",
            border: "1px solid #bdc3c7",
            "border-radius": "4px"
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "0.5rem 1rem",
            "font-size": "1rem",
            background: "#e67e22",
            color: "white",
            border: "none",
            "border-radius": "4px",
            cursor: "pointer",
            "font-weight": "500"
          }}
        >
          Add Task
        </button>
      </div>

      <ul style={{ "list-style": "none" }}>
        <For each={tasks()}>
          {(task) => (
            <li style={{
              display: "flex",
              "align-items": "center",
              gap: "0.5rem",
              padding: "0.5rem",
              "margin-bottom": "0.5rem",
              background: "white",
              "border-radius": "4px",
              border: "1px solid #ecf0f1"
            }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                style={{ cursor: "pointer" }}
              />
              <span style={{
                flex: "1",
                "text-decoration": task.completed ? "line-through" : "none",
                color: task.completed ? "#95a5a6" : "#2c3e50"
              }}>
                {task.text}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  padding: "0.25rem 0.5rem",
                  background: "#e74c3c",
                  color: "white",
                  border: "none",
                  "border-radius": "3px",
                  cursor: "pointer",
                  "font-size": "0.875rem"
                }}
              >
                Delete
              </button>
            </li>
          )}
        </For>
      </ul>

      {tasks().length === 0 && (
        <p style={{ "text-align": "center", color: "#95a5a6", "font-style": "italic" }}>
          No tasks yet. Add one to get started!
        </p>
      )}
    </div>
  );
}

