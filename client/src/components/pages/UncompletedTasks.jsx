import { useSelector } from "react-redux";
import Card from "../card/Card";
import ChangeModel from "../ChangeModel";
import { v4 as uuid } from "uuid";

export default function UncompletedTasks() {
  const data = useSelector((state) => state.todo.allTasks);

  const uncompletedTasks = data.filter((task) => task.completed === false);

  return (
    <>
      <div className="middle-cards">
        <h2>
          Uncompleted Tasks (
          {uncompletedTasks.length === 1
            ? "1 task"
            : `${uncompletedTasks.length} tasks`}
          )
        </h2>
        <ChangeModel index={0} />
        <div className="parent-of-cards">
          {uncompletedTasks.map((task, index) => (
            <Card key={uuid()} task={task} index={index} />
          ))}
        </div>
      </div>
    </>
  );
}
