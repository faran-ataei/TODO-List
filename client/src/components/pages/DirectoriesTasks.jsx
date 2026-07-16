import { useSelector } from "react-redux";
import Card from "../card/Card";
import ChangeModel from "../ChangeModel";
import { v4 as uuid } from "uuid";
import { useParams } from "react-router-dom";

export default function DirectoriesTasks() {
  const { directory: directoryParam } = useParams();
  const allTasks = useSelector((state) => state.todo.allTasks);
  const directories = useSelector((state) => state.directory.directories);


  const matchedDirectory = directories.find(
    (dir) => dir.name.toLowerCase() === directoryParam.toLowerCase()
  );


  const filteredTasks = matchedDirectory
    ? allTasks.filter((task) => task.directory === matchedDirectory._id)
    : [];

  return (
    <div className="middle-cards">
      <h2>
        Tasks in "{directoryParam}" (
        {filteredTasks.length === 1
          ? "1 task"
          : `${filteredTasks.length} tasks`}
        )
      </h2>
      <ChangeModel index={0} />
      <div className="parent-of-cards">
        {filteredTasks.map((task, index) => (
          <Card key={uuid()} task={task} index={index} />
        ))}
      </div>
    </div>
  );
}