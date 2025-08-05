import React, { useState, useEffect, useRef } from 'react'

const TaskItem = ({ 
  task, 
  onToggle, 
  onUpdate, 
  onDelete, 
  isEditing, 
  setEditing 
}) => {
  const [editValue, setEditValue] = useState(task.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSave = () => {
    if (editValue.trim()) {
      onUpdate(task.id, editValue)
    }
  }

  const handleCancel = () => {
    setEditValue(task.text)
    setEditing(null)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  if (isEditing) {
    return (
      <div className={`task-item ${task.completed ? 'completed' : ''}`}>
        <div className={`task-checkbox ${task.completed ? 'checked' : ''}`}>
          {task.completed ? '✓' : ''}
        </div>
        <input
          ref={inputRef}
          type="text"
          className="edit-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyPress}
          maxLength="200"
        />
        <div className="edit-actions">
          <button className="action-btn save-btn" onClick={handleSave}>
            Save
          </button>
          <button className="action-btn cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div 
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
      >
        {task.completed ? '✓' : ''}
      </div>
      <div className="task-text">
        {task.text}
      </div>
      <div className="task-actions">
        <button 
          className="action-btn edit-btn" 
          onClick={() => setEditing(task.id)}
        >
          Edit
        </button>
        <button 
          className="action-btn delete-btn" 
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskItem