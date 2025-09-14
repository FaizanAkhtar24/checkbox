import React, { useState } from 'react';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

function Check() {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, text: 'Complete React project setup', completed: false },
    { id: 2, text: 'Design custom checkbox component', completed: true },
    { id: 3, text: 'Implement smooth animations', completed: false },
    { id: 4, text: 'Test responsive design', completed: false },
    { id: 5, text: 'Write documentation', completed: false },
    { id: 6, text: 'Deploy to production', completed: false }
  ]);

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-5">
            <h1 className="text-2xl font-bold text-white mb-2">My Tasks</h1>
            <p className="text-indigo-100 text-sm">
              {completedCount} of {todos.length} completed
            </p>
          </div>

          {/* Progress Bar */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{Math.round((completedCount / todos.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(completedCount / todos.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Todo List */}
          <div className="p-6">
            <div className="space-y-4">
              {todos.map((todo) => (
                <div key={todo.id} className="group">
                  <label className="flex items-center cursor-pointer p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                    {/* Hidden checkbox input */}
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="hidden-checkbox"
                    />
                    
                    {/* Custom checkbox span */}
                    <span className="custom-checkbox"></span>
                    
                    {/* Label text */}
                    <span className={`ml-4 text-gray-800 transition-all duration-300 select-none ${
                      todo.completed 
                        ? 'line-through text-gray-500' 
                        : 'group-hover:text-indigo-600'
                    }`}>
                      {todo.text}
                    </span>
                  </label>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {todos.length - completedCount} remaining
                </span>
                <span className="text-indigo-600 font-medium">
                  {completedCount > 0 && `${completedCount} done!`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Click on items to mark them as complete
        </p>
      </div>
    </div>
  );
}

export default Check;