import { useAuth } from '../context/AuthContext'
import { Button } from './ui/button'
import { CheckSquare, Clock, ListTodo, LogOut, Sparkles } from 'lucide-react'

export default function Navbar({ filter, setFilter }) {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  const filterOptions = [
    { key: 'all', label: 'All Todos', icon: ListTodo },
    { key: 'completed', label: 'Completed', icon: CheckSquare },
    { key: 'pending', label: 'Pending', icon: Clock }
  ]

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-xl border-b border-white/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">TodoMaster</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2 bg-white/10 rounded-lg p-1 backdrop-blur-sm">
              {filterOptions.map(({ key, label, icon: Icon }) => (
                <Button
                  key={key}
                  variant={filter === key ? 'secondary' : 'ghost'}
                  onClick={() => setFilter(key)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
                    filter === key
                      ? 'bg-white text-indigo-600 shadow-md hover:bg-white/90'
                      : 'text-white hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Button>
              ))}
            </div>
            {user && (
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
