import { Form, Modal, Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "../../redux/slices/todo.slicer";
import { useState } from "react";
import { useEffect } from "react";

export default function ModalAddTask({ show, handleClose }) {
  const dispatch = useDispatch();
  const directories = useSelector((state) => state.directory.directories);
  const [directory, setDirectories] = useState([]);

  useEffect(() => {
    setDirectories(directories);
  }, [dispatch, directories]);
 
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      deadline: "",
      directory: "",
      important: false,
      completed: false,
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

  const userId = useSelector((state) => state.user.user.id);
  
  function onSubmit(data) {
    const directoryId = directory.find((dir) => dir.name === data.directory);
    dispatch(addTask({ ...data, userId: userId, directory: directoryId._id }));

    reset();
    handleClose();
  }

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Add a task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
            <Form.Label>Title</Form.Label>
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
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Date</Form.Label>
            <Form.Control
              {...register("deadline", {
                required: true,
                min: Date.now(),
                max: Date.now() + 31536000000,
              })}
              type="date"
            />
            {errors.deadline && (
              <p className="text-danger">
                {helperText.deadline[errors.deadline.type]}
              </p>
            )}
          </Form.Group>

          <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
            <Form.Label>Description</Form.Label>
            <Form.Control {...register("description")} as="textarea" rows={3} />
            {errors.description && (
              <p className="text-danger">
                {helperText.description[errors.description.type]}
              </p>
            )}
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicCheckbox">
            <Form.Check
              {...register("important")}
              type="checkbox"
              label="Important"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicCheckbox">
            <Form.Check
              {...register("completed")}
              type="checkbox"
              label="Completed"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicSelect">
            <Form.Label>Directory</Form.Label>
            <Form.Select {...register("directory", { required: true })}>
              {useSelector((state) => state.directory.directories).map(
                (directory, index) => (
                  <option key={index}>{directory.name}</option>
                )
              )}
            </Form.Select>
            {errors.directory && (
              <p className="text-danger">{helperText.directory.required}</p>
            )}
          </Form.Group>
          <Button variant="primary" type="submit">
            Submit
          </Button>
          <Button variant="secondary" onClick={handleClose} className="ms-2">
            Close
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
