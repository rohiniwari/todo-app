import { useState } from 'react'
import { Button } from './ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog'
import { CheckCircle, Circle, Edit, Trash2, Plus, Calendar, Clock, Sparkles } from 'lucide-react'

export default function MainContent({ selectedTodo, onToggleComplete, onDelete, onUpdateTitle }) {
  const [editTitle, setEditTitle] = useState('')
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const handleEdit = () => {
    if (selectedTodo) {
      setEditTitle(selectedTodo.title)
      setIsEditModalOpen(true)
    }
  }

  const handleSaveEdit = () => {
    if (editTitle.trim() && selectedTodo) {
      onUpdateTitle(selectedTodo.id, editTitle.trim())
      setIsEditModalOpen(false)
      setEditTitle('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit()
    }
  }

  if (!selectedTodo) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Plus className="w-16 h-16 text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-3">Select a Todo</h3>
          <p className="text-slate-600 leading-relaxed">
            Choose a todo from the sidebar to view its details, edit it, or mark it as complete.
          </p>
          <div className="mt-6 flex justify-center space-x-4 text-sm text-slate-500">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Click to select</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Green = Complete</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Todo Details Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Todo Details</h2>
                  <p className="text-blue-100 text-sm">Manage your task</p>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleEdit}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => onDelete(selectedTodo.id)}
                  className="bg-red-500/20 border-red-400/30 text-white hover:bg-red-500/30 backdrop-blur-sm"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Title Section */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Edit className="w-5 h-5 text-blue-600" />
                  </div>
                  <label className="text-lg font-semibold text-slate-800">Title</label>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <p className="text-slate-900 text-lg font-medium leading-relaxed">
                    {selectedTodo.title}
                  </p>
                </div>
              </div>

              {/* Status Section */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <label className="text-lg font-semibold text-slate-800">Status</label>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => onToggleComplete(selectedTodo.id, !selectedTodo.completed)}
                    className={`w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-xl transition-all duration-200 shadow-sm ${
                      selectedTodo.completed
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 shadow-green-200'
                        : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:from-amber-500 hover:to-orange-600 shadow-amber-200'
                    }`}
                  >
                    {selectedTodo.completed ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                    <span className="font-semibold text-lg">
                      {selectedTodo.completed ? 'Completed' : 'Mark as Complete'}
                    </span>
                  </button>

                  <div className="flex items-center justify-center space-x-2 text-sm text-slate-500 bg-slate-50 px-4 py-2 rounded-lg">
                    <Clock className="w-4 h-4" />
                    <span>Status: {selectedTodo.completed ? 'Done' : 'In Progress'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Created: {new Date(selectedTodo.createdAt?.toDate?.() || Date.now()).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${selectedTodo.completed ? 'bg-green-400' : 'bg-amber-400'}`}></div>
                  <span>{selectedTodo.completed ? 'Task Completed' : 'Task Pending'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Edit className="w-5 h-5 text-blue-600" />
              <span>Edit Todo</span>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Update Title</label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                placeholder="Enter new todo title..."
              />
            </div>
            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setIsEditModalOpen(false)}
                className="px-6 py-2 rounded-lg"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveEdit}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg shadow-md"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
