import TaskItem from './TaskItem'

function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-slate-400 italic">No tasks found. Your schedule is clear!</p>
      </div>
    )
  }

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    const priorities = { high: 0, medium: 1, low: 2 }
    return priorities[a.priority] - priorities[b.priority]
  })

  return (
    <div className="space-y-4">
      {sortedTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}

export default TaskList
