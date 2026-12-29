function TaskItem({ task }) {
  return (
    <div className="task-item">
      <p className="task-item__title">
        {task.title}
      </p>

      <div className="task-item__meta">
        {task.assignee && (
          <span>Ответственный: {task.assignee}</span>
        )}

        {task.deadline && (
          <span>Срок: {task.deadline}</span>
        )}
      </div>
    </div>
  );
}

export default TaskItem;