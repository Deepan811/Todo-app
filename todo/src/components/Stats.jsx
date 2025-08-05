import React from 'react'

const Stats = ({ stats }) => {
  return (
    <section className="stats">
      <div className="stat-card">
        <div className="stat-number">{stats.total}</div>
        <div className="stat-label">Total Tasks</div>
      </div>
      <div className="stat-card">
        <div className="stat-number">{stats.completed}</div>
        <div className="stat-label">Completed</div>
      </div>
      <div className="stat-card">
        <div className="stat-number">{stats.pending}</div>
        <div className="stat-label">Pending</div>
      </div>
      <div className="stat-card">
        <div className="stat-number">{stats.completionRate}%</div>
        <div className="stat-label">Progress</div>
      </div>
    </section>
  )
}

export default Stats