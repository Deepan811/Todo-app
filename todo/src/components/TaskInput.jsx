import React, { useState } from 'react'

const TaskInput = ({ onAddTask }) => {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onAddTask(inputValue)
      setInputValue('')
    }
  }

  return (
    <section className="task-input-section">
      <form onSubmit={handleSubmit} className="input-group">
        <input 
          type="text" 
          className="task-input" 
          placeholder="What do you need to do today?"
          maxLength="200"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-btn">
          Add Task
        </button>
      </form>
    </section>
  )
}

export default TaskInput