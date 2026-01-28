import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/todoSlice";

function ListTask() {
  const { tasks, filter } = useSelector(state => state.todo);
  const dispatch = useDispatch();

  const filtered = tasks.filter(t =>
    filter === "done" ? t.isDone :
    filter === "notDone" ? !t.isDone :
    true
  );

  return (
    <>
      <button onClick={() => dispatch(setFilter("all"))}>All</button>
      <button onClick={() => dispatch(setFilter("done"))}>Done</button>
      <button onClick={() => dispatch(setFilter("notDone"))}>Not Done</button>

      {filtered.map(t => <Task key={t.id} task={t} />)}
    </>
  );
}

export default ListTask;
