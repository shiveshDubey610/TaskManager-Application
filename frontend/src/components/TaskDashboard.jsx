import { useState } from 'react'
import TaskItem from './TaskItem'
import { Filter, Search } from 'lucide-react'

function TaskDashboard({ tasks, onDelete, onToggleComplete, onEdit }) {
  const [filter, setFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'All' || task.status === filter
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter
    return matchesFilter && matchesPriority
  })

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div className="filter-group-container" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)', marginBottom: '4px' }}>Filter Tasks</div>
          <div className="filter-group" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', alignSelf: 'center', marginRight: '8px', minWidth: '60px' }}>Status:</span>
            <button 
              className={`secondary-btn ${filter === 'All' ? 'active-filter' : ''}`} 
              onClick={() => setFilter('All')}
              style={filter === 'All' ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
            >
              All
            </button>
            <button 
              className={`secondary-btn ${filter === 'Pending' ? 'active-filter' : ''}`} 
              onClick={() => setFilter('Pending')}
              style={filter === 'Pending' ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
            >
              Pending
            </button>
            <button 
              className={`secondary-btn ${filter === 'Completed' ? 'active-filter' : ''}`} 
              onClick={() => setFilter('Completed')}
              style={filter === 'Completed' ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
            >
              Completed
            </button>
          </div>

          <div className="filter-group" style={{ display: 'flex', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', alignSelf: 'center', marginRight: '8px', minWidth: '60px' }}>Priority:</span>
            <button 
              className={`secondary-btn ${priorityFilter === 'All' ? 'active-filter' : ''}`} 
              onClick={() => setPriorityFilter('All')}
              style={priorityFilter === 'All' ? { background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' } : {}}
            >
              All
            </button>
            <button 
              className={`secondary-btn ${priorityFilter === 'Low' ? 'badge-low' : ''}`} 
              onClick={() => setPriorityFilter('Low')}
              style={priorityFilter === 'Low' ? { background: 'var(--success)', color: 'white', borderColor: 'var(--success)' } : {}}
            >
              Low
            </button>
            <button 
              className={`secondary-btn ${priorityFilter === 'Medium' ? 'badge-medium' : ''}`} 
              onClick={() => setPriorityFilter('Medium')}
              style={priorityFilter === 'Medium' ? { background: '#f59e0b', color: 'white', borderColor: '#f59e0b' } : {}}
            >
              Medium
            </button>
            <button 
              className={`secondary-btn ${priorityFilter === 'High' ? 'badge-high' : ''}`} 
              onClick={() => setPriorityFilter('High')}
              style={priorityFilter === 'High' ? { background: 'var(--danger)', color: 'white', borderColor: 'var(--danger)' } : {}}
            >
              High
            </button>
          </div>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state card">
          <p>No tasks found. Create a new one to get started!</p>
        </div>
      ) : (
        <div className="task-grid">
          {filteredTasks.map(task => (
            <TaskItem 
              key={task._id} 
              task={task} 
              onDelete={onDelete} 
              onToggleComplete={onToggleComplete}
              onEdit={() => onEdit(task)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TaskDashboard
