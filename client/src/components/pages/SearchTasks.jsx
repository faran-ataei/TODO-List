import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Card from "../card/Card";
import ChangeModel from "../ChangeModel";
import { v4 as uuid } from "uuid";

export default function SearchTasks() {
  const { task } = useParams();
  const allTasks = useSelector((state) => state.todo.allTasks);

  const filteredTasks = allTasks.filter((t) =>
    t.title.toLowerCase().includes(task.toLowerCase())
  );

  return (
    <div className="middle-cards">
      <h2>
        Search Results for: <span style={{ color: "#007bff" }}>{task}</span>
      </h2>
      <ChangeModel index={0} />
      <div className="parent-of-cards">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((t, index) => (
            <Card key={uuid()} task={t} index={index} />
          ))
        ) : (
          <h4 style={{ marginTop: "2rem", color: "gray" }}>
            No task found with this name.
          </h4>
        )}
      </div>
    </div>
  );
}