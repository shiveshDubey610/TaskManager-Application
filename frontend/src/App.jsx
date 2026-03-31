import { useState, useEffect } from 'react'
import axios from 'axios'
import { Plus, LogOut, User as UserIcon, ListChecks, CheckCircle2, AlertTriangle, Calendar, Clock } from 'lucide-react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import TaskDashboard from './components/TaskDashboard'
import TaskForm from './components/TaskForm'
import Login from './components/Login'
import Signup from './components/Signup'
import { AuthProvider, useAuth } from './context/AuthContext'
import { TASKS_URL } from './config'

const API_URL = TASKS_URL

function AppContent() {
  const { user, token, logout, loading: authLoading } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const fetchTasks = async () => {
    if (!token) return
    try {
      setLoading(true)
      const response = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setTasks(response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
      if (error.response?.status === 401) logout()
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) fetchTasks()
  }, [token])

  const handleAddTask = async (taskData) => {
    try {
      await axios.post(API_URL, taskData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchTasks()
      setIsFormOpen(false)
    } catch (error) {
      console.error('Error adding task:', error)
    }
  }

  const handleUpdateTask = async (id, taskData) => {
    try {
      await axios.put(`${API_URL}/${id}`, taskData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchTasks()
      setEditingTask(null)
      setIsFormOpen(false)
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_URL}/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        fetchTasks()
      } catch (error) {
        console.error('Error deleting task:', error)
      }
    }
  }

  const handleToggleComplete = async (id) => {
    try {
      await axios.patch(`${API_URL}/${id}/toggle`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchTasks()
    } catch (error) {
      console.error('Error toggling task:', error)
    }
  }

  const openEditForm = (task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  if (authLoading) return <div className="loading-screen">Loading Auth...</div>

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup />} />
        <Route path="/" element={
          user ? (
            <div className="app-container">
              <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                  <h1>TaskMaster</h1>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                    <UserIcon size={16} />
                    <span>Hello, {user.username}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button onClick={() => { setEditingTask(null); setIsFormOpen(true); }}>
                    <Plus size={20} />
                    Create Task
                  </button>
                  <button className="secondary-btn" onClick={logout} style={{ padding: '12px' }}>
                    <LogOut size={20} />
                  </button>
                </div>
              </header>

              <div className="stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ textAlign: 'center', padding: '1.25rem', position: 'relative' }}>
                  <ListChecks size={24} style={{ position: 'absolute', top: '12px', right: '12px', opacity: 0.1 }} />
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Total Tasks</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{tasks.length}</div>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: '1.25rem', position: 'relative' }}>
                  <Clock size={24} style={{ position: 'absolute', top: '12px', right: '12px', opacity: 0.5, color: '#f59e0b' }} />
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Pending</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#f59e0b' }}>
                    {tasks.filter(t => t.status === 'Pending').length}
                  </div>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: '1.25rem', position: 'relative' }}>
                  <CheckCircle2 size={24} style={{ position: 'absolute', top: '12px', right: '12px', opacity: 0.5, color: 'var(--success)' }} />
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Completed</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--success)' }}>
                    {tasks.filter(t => t.status === 'Completed').length}
                  </div>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: '1.25rem', position: 'relative', borderLeft: '3px solid var(--danger)' }}>
                  <AlertTriangle size={24} style={{ position: 'absolute', top: '12px', right: '12px', opacity: 0.5, color: 'var(--danger)' }} />
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>High Priority</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--danger)' }}>
                    {tasks.filter(t => t.priority === 'High' && t.status !== 'Completed').length}
                  </div>
                </div>
                <div className="card" style={{ textAlign: 'center', padding: '1.25rem', position: 'relative', borderLeft: '3px solid var(--primary)' }}>
                  <Calendar size={24} style={{ position: 'absolute', top: '12px', right: '12px', opacity: 0.5, color: 'var(--primary)' }} />
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Due Soon</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                    {tasks.filter(t => {
                      if (!t.dueDate || t.status === 'Completed') return false
                      const diff = new Date(t.dueDate) - new Date()
                      return diff > 0 && diff < (3 * 24 * 60 * 60 * 1000)
                    }).length}
                  </div>
                </div>
              </div>

              {loading ? (
                <div style={{ textAlign: 'center', padding: '4rem' }}>Loading tasks...</div>
              ) : (
                <TaskDashboard 
                  tasks={tasks} 
                  onDelete={handleDeleteTask} 
                  onToggleComplete={handleToggleComplete}
                  onEdit={openEditForm}
                />
              )}

              {isFormOpen && (
                <TaskForm 
                  onClose={() => setIsFormOpen(false)} 
                  onSubmit={editingTask ? (data) => handleUpdateTask(editingTask._id, data) : handleAddTask}
                  initialData={editingTask}
                />
              )}
            </div>
          ) : (
            <Navigate to="/login" />
          )
        } />
      </Routes>
    </Router>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
