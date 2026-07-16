import { useSelector } from "react-redux";
import Card from "../card/Card";
import ChangeModel from "../ChangeModel";
import { v4 as uuid } from "uuid";

export default function ImportantTasks() {
  const data = useSelector((state) => state.todo.allTasks);

  const importantTasks = data.filter((task) => task.important);

  return (
    <div className="middle-cards">
      <h2>
        Important Tasks (
        {importantTasks.length === 1
          ? "1 task"
          : `${importantTasks.length} tasks`}
        )
      </h2>

      <ChangeModel index={0} />

      <div className="parent-of-cards">

        {importantTasks.map((task, index) => (
          <Card key={uuid()} task={task} index={index} />
        ))}
      </div>
    </div>
  );
}