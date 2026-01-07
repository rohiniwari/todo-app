import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { fetchTodos, addTodo, updateTodo, deleteTodo, subscribeToTodos } from '../services/todo.service'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'

export default function Todos() {
  const { user } = useAuth()
  const [todos, setTodos] = useState([])
  const [selectedTodo, setSelectedTodo] = useState(null)
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let unsubscribe = null

    if (user) {
      // Set up real-time listener
      unsubscribe = subscribeToTodos(user.uid, (todosData) => {
        setTodos(todosData)
        setLoading(false)
      })
    }

    // Cleanup listener on unmount or user change
    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [user])

  const handleAddTodo = async (title) => {
    try {
      await addTodo(user.uid, title)
      // No need to update local state - real-time listener will handle it
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }

  const handleToggleComplete = async (id, completed) => {
    try {
      await updateTodo(id, { completed })
      setTodos(prev => prev.map(todo =>
        todo.id === id ? { ...todo, completed } : todo
      ))
      if (selectedTodo?.id === id) {
        setSelectedTodo(prev => ({ ...prev, completed }))
      }
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id)
      setTodos(prev => prev.filter(todo => todo.id !== id))
      if (selectedTodo?.id === id) {
        setSelectedTodo(null)
      }
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  const handleUpdateTitle = async (id, title) => {
    try {
      await updateTodo(id, { title })
      setTodos(prev => prev.map(todo =>
        todo.id === id ? { ...todo, title } : todo
      ))
      if (selectedTodo?.id === id) {
        setSelectedTodo(prev => ({ ...prev, title }))
      }
    } catch (error) {
      console.error('Error updating todo title:', error)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar filter={filter} setFilter={setFilter} />
      <div className="flex flex-1">
        <Sidebar
          todos={todos}
          selectedTodo={selectedTodo}
          onSelectTodo={setSelectedTodo}
          onAddTodo={handleAddTodo}
          filter={filter}
        />
        <MainContent
          selectedTodo={selectedTodo}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
          onUpdateTitle={handleUpdateTitle}
        />
      </div>
      <Footer />
    </div>
  )
}
