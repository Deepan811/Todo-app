import React from 'react'
import TaskItem from './TaskItem'

const TaskList = ({ 
  tasks, 
  onToggleTask, 
  onUpdateTask, 
  onDeleteTask, 
  editingId, 
  setEditingId 
}) => {
  if (tasks.length === 0) {
    return (
      <section className="tasks-section">
        <h2 className="section-title">
          <span>📋</span>
          Today's Tasks
        </h2>
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h3>No tasks yet</h3>
          <p>Add your first task above to get started with your daily planning!</p>
        </div>
      </section>
    )
  }

  return (
    <section className="tasks-section">
      <h2 className="section-title">
        <span>📋</span>
        Today's Tasks
      </h2>
      <div className="tasks-list">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggleTask}
            onUpdate={onUpdateTask}
            onDelete={onDeleteTask}
            isEditing={editingId === task.id}
            setEditing={setEditingId}
          />
        ))}
      </div>
    </section>
  )
}

export default TaskList