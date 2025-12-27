import React, { useState, useEffect } from 'react';

function Priority({ level }) {
  if (!level) return null;
  const styles = {
    High: 'text-red-500 bg-red-100 dark:bg-red-900/30',
    Medium: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
    Low: 'text-green-500 bg-green-100 dark:bg-green-900/30',
  };
  return (
    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${styles[level] ?? ''}`}>
      {level}
    </span>
  );
}

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [showInput, setShowInput] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        setTodos([]);
      }
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleSave = () => {
    const trimmed = input.trim();
    if (trimmed.length > 0) {
      setTodos([...todos, { text: trimmed, completed: false }]);
      setInput('');
      setShowInput(false);
    }
  };

  const handleCancel = () => {
    setInput('');
    setShowInput(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  };

  const toggleTodo = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-card-light dark:bg-card-dark rounded-DEFAULT shadow-md flex-grow flex flex-col border border-gray-200 dark:border-gray-700 p-5 overflow-hidden">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <span className="material-icons-round text-primary text-xl">check_circle</span>
          To Do List
        </h2>

        {!showInput && (
          <button
            onClick={() => setShowInput(true)}
            className="p-0.5 rounded-md text-primary hover:bg-primary/10 transition flex items-center justify-center"
            aria-label="Add task"
          >
            <span className="material-icons-round text-base">add</span>
          </button>
        )}
      </div>

      {showInput && (
        <div className="mb-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a new task..."
              className="flex-grow px-2 py-1 text-xs bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <button
              onClick={handleSave}
              className="p-1 rounded-md text-primary hover:bg-primary/10 transition flex items-center justify-center"
              aria-label="Save task"
            >
              <span className="material-icons-round text-sm">check</span>
            </button>
            <button
              onClick={handleCancel}
              className="p-1 rounded-md text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center justify-center"
              aria-label="Cancel"
            >
              <span className="material-icons-round text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Todo List */}
      <ul className="overflow-y-auto flex-grow pr-1 custom-scrollbar">
        {todos.length === 0 ? (
          <li className="text-center text-gray-400 dark:text-gray-500 py-8 text-sm">
            No tasks yet. Add one to get started!
          </li>
        ) : (
          todos.map((todo, index) => (
            <li key={index} className="flex items-start gap-3 group">
              <button
                onClick={() => toggleTodo(index)}
                className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition cursor-pointer ${
                  todo.completed
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-300 dark:border-gray-600 hover:border-primary'
                }`}
                aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
              >
                {todo.completed && (
                  <span className="material-icons-round text-blue-400 text-base leading-none">check_circle</span>
                )}
              </button>

              <div className="flex-grow">
                <span
                  onClick={() => toggleTodo(index)}
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    todo.completed
                      ? 'line-through text-gray-400 dark:text-gray-500'
                      : 'group-hover:text-blue-400'
                  }`}
                >
                  {todo.text}
                </span>
              </div>

              <button
                onClick={() => deleteTodo(index)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-red-500"
                aria-label="Delete task"
              >
                <span className="material-icons-round text-lg">delete</span>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default TodoList;