import { Form, Modal, Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { updateTask } from "../../redux/slices/todo.slicer";
import { useState, useEffect } from "react";

export default function ModalEditTask({ show, handleClose, data }) {
  const dispatch = useDispatch();
  const directories = useSelector((state) => state.directory.directories);
  const [directory, setDirectory] = useState([]);

  useEffect(() => {
    setDirectory(directories);
  }, [directories]);


  function formatDate(dateString) {
    return new Date(dateString).toISOString().split("T")[0];
  }

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      ...data,
      deadline: formatDate(data.deadline),
    },
  });

  const helperText = {
    title: {
      required: "Title is required",
      maxLength: "Title cannot exceed 100 characters",
      minLength: "Title must be at least 5 characters",
    },
    directory: {
      required: "Directory is required",
    },
    deadline: {
      required: "Deadline is required",
      min: "Deadline cannot be in the past",
      max: "Deadline cannot exceed 1 year from today",
    },
  };

  
  function onSubmit(formData) {
    dispatch(updateTask(formData)); 
    reset();
    handleClose();
  }

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Edit task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3" controlId="taskTitle">
            <Form.Label>Task title</Form.Label>
            <Form.Control
              {...register("title", {
                required: true,
                maxLength: 100,
                minLength: 5,
              })}
              type="text"
              placeholder="Enter task title"
            />
            {errors.title && (
              <p className="text-danger">
                {helperText.title[errors.title.type]}
              </p>
            )}
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskDeadline">
            <Form.Label>Deadline</Form.Label>
            <Form.Control
              {...register("deadline", {
                required: true,
              })}
              type="date"
            />
            {errors.deadline && (
              <p className="text-danger">
                {helperText.deadline[errors.deadline.type]}
              </p>
            )}
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskDescription">
            <Form.Label>Task description</Form.Label>
            <Form.Control
              {...register("description")}
              as="textarea"
              rows={3}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskImportant">
            <Form.Check
              {...register("important")}
              type="checkbox"
              label="Important"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskCompleted">
            <Form.Check
              {...register("completed")}
              type="checkbox"
              label="Completed"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskDirectory">
            <Form.Label>Directory</Form.Label>
            <Form.Select {...register("directory", { required: true })}>
              {directory.map((dir) => (
                <option key={dir._id} value={dir._id}>
                  {dir.name}
                </option>
              ))}
            </Form.Select>
            {errors.directory && (
              <p className="text-danger">{helperText.directory.required}</p>
            )}
          </Form.Group>

          <div className="d-flex justify-content-end gap-2">
            <Button variant="primary" type="submit">
              Submit
            </Button>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}