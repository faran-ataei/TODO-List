import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import ModalEditTask from "../add task/ModalEditTask";
import { deleteTask, updateTask } from "../../redux/slices/todo.slicer";

function BasicExample({ task, index }) {
  const dispatch = useDispatch();
  const directories = useSelector((state) => state.directory.directories);
  const [directory, setDirectory] = useState([]);

  useEffect(() => {
    setDirectory(directories);
  }, [directories]);

  const [show, setShow] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const handleShowEdit = () => setShowEdit(true);
  const handleCloseEdit = () => setShowEdit(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const directoryName =
    directory.find((dir) => dir._id === task.directory)?.name || "Unknown";

  const cardContent = (
    <Card
      style={{
        width: "18rem",
        marginRight: "18px",
        marginBottom: "60px",
        background: index === 0 ? "rgb(176, 44, 176)" : "white",
        color: index === 0 ? "white" : "black",
      }}
    >
      <div className="directory-name" style={{ color: "black" }}>
        <p>{directoryName}</p>
      </div>

      <Card.Body>
        <Card.Title className="title">{task.title}</Card.Title>
        <Card.Text className="description">{task.description}</Card.Text>
        <Card.Text className="d-flex align-items-center deadline">
          <img src="/assets/date.svg" alt="" className="image-icon" />
          {new Date(task.deadline).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </Card.Text>

        <div className="dashed-of-carts"></div>

        <div className="d-flex justify-content-between">
          {task.completed ? (
            <Button
              className="completed-btn"
              onClick={() =>
                dispatch(updateTask({ ...task, completed: false }))
              }
            >
              Completed
            </Button>
          ) : (
            <Button
              className="uncompleted-btn"
              onClick={() => dispatch(updateTask({ ...task, completed: true }))}
            >
              Uncompleted
            </Button>
          )}

          <div>
            {task.important ? (
              <i
                className="bi bi-star-fill text-danger star-icon"
                onClick={() =>
                  dispatch(updateTask({ ...task, important: false }))
                }
              ></i>
            ) : (
              <i
                className="bi bi-star star-icon"
                onClick={() =>
                  dispatch(updateTask({ ...task, important: true }))
                }
              ></i>
            )}

            <img
              src="/assets/trash.svg"
              alt=""
              className="trash-icon"
              onClick={handleShow}
            />

            <Modal
              className="modal"
              show={show}
              onHide={handleClose}
              animation={false}
            >
              <Modal.Header closeButton>
                <Modal.Title>You are deleting a task</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Are you sure you want to delete this task?
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                  Close
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    dispatch(deleteTask(task._id));
                    handleClose();
                  }}
                >
                  Confirm
                </Button>
              </Modal.Footer>
            </Modal>

            <img
              src="/assets/options.svg"
              alt=""
              className="options-icon"
              onClick={handleShowEdit}
            />
          </div>
        </div>
      </Card.Body>
    </Card>
  );

  return (
    <>
      {cardContent}
      <ModalEditTask
        show={showEdit}
        handleClose={handleCloseEdit}
        data={task}
      />
    </>
  );
}

export default BasicExample;
