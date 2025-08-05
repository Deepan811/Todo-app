import React, { useState, useEffect } from 'react'

const Header = () => {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const updateDate = () => {
      const now = new Date()
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }
      setCurrentDate(now.toLocaleDateString('en-US', options))
    }

    updateDate()
    const interval = setInterval(updateDate, 60000)

    return () => clearInterval(interval)
  }, [])

  return (
    <header className="header">
      <h1>Daily Tasks</h1>
      <p>Stay organized and productive every day</p>
      <div className="date-display">
        {currentDate}
      </div>
    </header>
  )
}

export default Header