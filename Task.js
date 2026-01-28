import { useDispatch } from "react-redux";
import { toggleTask } from "../redux/todoSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  return (
    <div>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      {task.description}
    </div>
  );
}

export default Task;
