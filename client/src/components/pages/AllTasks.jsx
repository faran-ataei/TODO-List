import { useSelector } from "react-redux";
import Card from "../card/Card";
import ChangeModel from "../ChangeModel";
import { v4 as uuid } from "uuid";

export default function AllTasks() {
  const data = useSelector((state) => state.todo.allTasks);
  const orderList = useSelector((state) => state.todo.orderList);

  if (orderList === "none" || orderList === "order") {
    return (
      <>
        <div className="middle-cards">
          <h2>
            All Tasks (
            {data.length === 1 ? data.length + " task" : data.length + " tasks"}
            )
          </h2>
          <ChangeModel index={0} />
          <div className="parent-of-cards">
            {data.map((task, index) => {
              return <Card key={uuid()} task={task} index={index} />;
            })}
          </div>
        </div>
      </>
    );
  } else if (orderList === "earlier") {
    return (
      <>
        <div className="middle-cards">
          <h2>
            All Tasks (
            {data.length === 1 ? data.length + " task" : data.length + " tasks"}
            )
          </h2>
          <ChangeModel index={0} />
          <div className="parent-of-cards">
            {data
              .map((task, index) => {
                return <Card key={uuid()} task={task} index={index} />;
              })
              .sort(
                (a, b) =>
                  new Date(a.props.task.deadline) -
                  new Date(b.props.task.deadline)
              )}
          </div>
        </div>
      </>
    );
  } else if (orderList === "later") {
    return (
      <>
        <div className="middle-cards">
          <h2>
            All Tasks (
            {data.length === 1 ? data.length + " task" : data.length + " tasks"}
            )
          </h2>
          <ChangeModel index={0} />
          <div className="parent-of-cards">
            {data
              .map((task, index) => {
                return <Card key={uuid()} task={task} index={index} />;
              })
              .sort(
                (a, b) =>
                  new Date(a.props.task.deadline) -
                  new Date(b.props.task.deadline)
              )
              .reverse()}
          </div>
        </div>
      </>
    );
  } else if (orderList === "completed") {
    return (
      <>
        <div className="middle-cards">
          <h2>
            All Tasks (
            {data.length === 1 ? data.length + " task" : data.length + " tasks"}
            )
          </h2>
          <ChangeModel index={0} />
          <div className="parent-of-cards">
            {data
              .filter((task) => task.completed)
              .map((task, index) => (
                <Card key={uuid()} task={task} index={index} />
              ))}
            {data
              .filter((task) => !task.completed)
              .map((task, index) => {
                if (index === 0) {
                  return <Card key={uuid()} task={task} index={1} />;
                } else {
                  return <Card key={uuid()} task={task} index={index} />;
                }
              })}
          </div>
        </div>
      </>
    );
  } else if (orderList === "uncompleted") {
    return (
      <>
        <div className="middle-cards">
          <h2>
            All Tasks (
            {data.length === 1 ? data.length + " task" : data.length + " tasks"}
            )
          </h2>
          <ChangeModel index={0} />
          <div className="parent-of-cards">
            {data
              .filter((task) => !task.completed)
              .map((task, index) => (
                <Card key={uuid()} task={task} index={index} />
              ))}
            {data
              .filter((task) => task.completed)
              .map((task, index) => {
                if (index === 0) {
                  return <Card key={uuid()} task={task} index={1} />;
                } else {
                  return <Card key={uuid()} task={task} index={index} />;
                }
              })}
          </div>
        </div>
      </>
    );
  }
}
