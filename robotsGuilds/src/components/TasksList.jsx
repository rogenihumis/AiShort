import TaskItem from './TaskItem';

function TasksList({ tasks }) {
  return (
    <div className="tasks-list">
      <h2 className="tasks-list__title">Задачи</h2>

      {tasks.length === 0 ? (
        <p className="tasks-list__empty">
          На встрече задачи не обсуждались.
        </p>
      ) : (
        <div className="tasks-list__items">
          {tasks.map((task, index) => (
            <TaskItem key={index} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}

export default TasksList;