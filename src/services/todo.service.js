// Firebase todo CRUD calls should live here
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, onSnapshot } from 'firebase/firestore'
import { db } from '../lib/firebase'

export const fetchTodos = async (userId) => {
  const q = query(collection(db, 'todos'), where('userId', '==', userId))
  const querySnapshot = await getDocs(q)
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

// Real-time listener for todos
export const subscribeToTodos = (userId, callback) => {
  const q = query(collection(db, 'todos'), where('userId', '==', userId))
  return onSnapshot(q, (querySnapshot) => {
    const todos = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    callback(todos)
  })
}

export const addTodo = async (userId, title) => {
  const docRef = await addDoc(collection(db, 'todos'), {
    title,
    completed: false,
    userId,
    createdAt: new Date()
  })
  return { id: docRef.id, title, completed: false, userId }
}

export const updateTodo = async (id, updates) => {
  const docRef = doc(db, 'todos', id)
  await updateDoc(docRef, updates)
}

export const deleteTodo = async (id) => {
  await deleteDoc(doc(db, 'todos', id))
}
