import { useState } from 'react'
import { Button } from './ui/button'
import { Plus, CheckCircle, Circle, Sparkles, ListTodo } from 'lucide-react'

export default function Sidebar({ todos, selectedTodo, onSelectTodo, onAddTodo, filter }) {
  const [newTodoTitle, setNewTodoTitle] = useState('')

  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed
    if (filter === 'pending') return !todo.completed
    return true
  })

  const handleAddTodo = () => {
    if (newTodoTitle.trim()) {
      onAddTodo(newTodoTitle.trim())
      setNewTodoTitle('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo()
    }
  }

  return (
    <div className="w-80 bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 border-r border-purple-200 flex flex-col shadow-2xl">
      {/* Add Todo Section */}
      <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-lg font-semibold text-slate-800">Create Todo</h2>
        </div>
        <div className="flex space-x-3">
          <input
            type="text"
            id="new-todo-input"
            name="newTodoTitle"
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm bg-white"
            autoComplete="off"
          />
          <Button
            onClick={handleAddTodo}
            className="px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Todos List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-slate-100 p-2 rounded-lg">
              <ListTodo className="w-5 h-5 text-slate-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">
              Your Todos
              <span className="ml-2 text-sm font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                {filteredTodos.length}
              </span>
            </h3>
          </div>

          <div className="space-y-3">
            {filteredTodos.map(todo => (
              <div
                key={todo.id}
                onClick={() => onSelectTodo(todo)}
                className={`group p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
                  selectedTodo?.id === todo.id
                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 shadow-md transform scale-[1.02]'
                    : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-1 rounded-full transition-colors ${
                    todo.completed
                      ? 'bg-green-100 text-green-600'
                      : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-500'
                  }`}>
                    {todo.completed ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate transition-colors ${
                      todo.completed
                        ? 'text-slate-500 line-through'
                        : 'text-slate-900 group-hover:text-slate-800'
                    }`}>
                      {todo.title}
                    </p>
                    <div className="flex items-center mt-1 space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        todo.completed ? 'bg-green-400' : 'bg-amber-400'
                      }`} />
                      <span className="text-xs text-slate-500">
                        {todo.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredTodos.length === 0 && (
              <div className="text-center py-12">
                <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ListTodo className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500 text-sm font-medium">No todos found</p>
                <p className="text-slate-400 text-xs mt-1">Add your first todo above!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
