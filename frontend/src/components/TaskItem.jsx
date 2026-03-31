import { Trash2, Edit3, CheckCircle, Clock } from 'lucide-react'

function TaskItem({ task, onDelete, onToggleComplete, onEdit }) {
  const { _id, title, description, status, priority, dueDate, createdAt } = task

  const formatDate = (dateString, showYear = true) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: showYear ? 'numeric' : undefined 
    })
  }

  const isOverdue = dueDate && new Date(dueDate) < new Date() && status !== 'Completed'

  return (
    <div className={`card task-item ${status === 'Completed' ? 'task-completed-card' : ''}`} style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      <div className="task-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span className={`badge ${status === 'Completed' ? 'badge-completed' : 'badge-pending'}`}>
            {status}
          </span>
          {priority && (
            <span className={`badge badge-${priority.toLowerCase()}`}>
              {priority}
            </span>
          )}
        </div>
        <div className="task-actions" style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="secondary-btn" 
            onClick={onEdit} 
            style={{ padding: '6px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)' }}
            title="Edit"
          >
            <Edit3 size={14} color="var(--primary)" />
          </button>
          <button 
            className="danger-btn" 
            onClick={() => onDelete(_id)} 
            style={{ padding: '6px', borderRadius: '8px' }}
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '8px' }}>
        <div 
          className={`task-checkbox ${status === 'Completed' ? 'checked' : ''}`}
          onClick={() => onToggleComplete(_id)}
        >
          <CheckCircle className="task-checkbox-inner" size={14} />
        </div>
        <h3 style={{ 
          fontSize: '1.15rem', 
          fontWeight: 600,
          color: status === 'Completed' ? 'var(--text-muted)' : 'inherit', 
          textDecoration: status === 'Completed' ? 'line-through' : 'none',
          lineHeight: '1.4'
        }}>
          {title}
        </h3>
      </div>
      
      <p style={{ 
        color: 'var(--text-muted)', 
        fontSize: '0.9rem', 
        flex: 1, 
        marginBottom: '1.5rem', 
        display: '-webkit-box', 
        WebkitLineClamp: 3, 
        WebkitBoxOrient: 'vertical', 
        overflow: 'hidden' 
      }}>
        {description || 'No description provided.'}
      </p>

      <div className="task-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <Clock size={12} />
            Created {formatDate(createdAt, false)}
          </div>
          {dueDate && (
            <div className={`due-date ${isOverdue ? 'overdue' : ''}`}>
              <Clock size={12} />
              {isOverdue ? 'Overdue: ' : 'Due: '} {formatDate(dueDate)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TaskItem
