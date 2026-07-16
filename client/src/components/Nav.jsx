import React, { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ModalAddTask from "./add task/ModalAddTask";
import { addDirectory, getUserAllDirectories } from "../redux/slices/directories.slicer";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

const Sidebar = () => {
  const dispatch = useDispatch();
  const [directories, setDirectories] = useState(false);
  const directory = useSelector((state) => state.directory.directories);
  const [show, setShow] = useState(false);
  const [showForDirectories, setShowForDirectories] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleCloseForDirectories = () => setShowForDirectories(false);
  const handleShowForDirectories = () => setShowForDirectories(true);

  const userId = useSelector((state) => state.user.user.id);
  const getDirectories = async () => {
    try {
      await dispatch(getUserAllDirectories());
    } catch (error) {
      console.error("Failed to fetch directories:", error);
    }
  }

  useEffect(() => {
    getDirectories();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      directoryName: "",
    },
  });

  const helperText = {
    directoryName: {
      required: "Directory name is required",
      maxLength: {
        value: 20,
        message: "Directory name cannot exceed 20 characters",
      },

      minLength: {
        value: 3,
        message: "Directory name must be at least 3 characters long",
      },
    },
  };
  const onSubmit = (data) => {
    dispatch(addDirectory({name: data.directoryName, userId: userId}));
    reset();
    handleCloseForDirectories();
  };

  return (
    <>
      <ModalAddTask show={show} handleClose={handleClose} />
      <div
        style={{
          width: "100%",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h5 className="mb-4 title-top-nav">TO-DO LIST</h5>

          <div className="mb-4">
            <Button
              className="mb-2 w-100 mb-4"
              variant="primary"
              onClick={handleShow}
            >
              Add new task
            </Button>
            <div className="d-grid gap-2">
              <NavLink to="/" className="nav-link">
                All tasks
              </NavLink>
              <NavLink to="/important" className="nav-link">
                Important tasks
              </NavLink>
              <NavLink to="/completed" className="nav-link">
                Completed tasks
              </NavLink>
              <NavLink to="/uncompleted" className="nav-link">
                Uncompleted tasks
              </NavLink>
            </div>
          </div>

          <Button
            className="directory-btn"
            onClick={() => {
              setDirectories(!directories);
            }}
          >
            {directories ? (
              <i className="bi bi-chevron-compact-up"></i>
            ) : (
              <i className="bi bi-chevron-compact-down"></i>
            )}{" "}
            Directories
          </Button>
          {directories && (
            <div className="directories-list">
              {directory.map((directory, index) => (
                <NavLink
                  key={index}
                  to={`/${directory.name.toLowerCase()}/tasks`}
                  className="nav-link"
                >
                  {directory.name}
                </NavLink>
              ))}
            </div>
          )}
        </div>

        <div>
          <Button
            variant="light"
            style={{
              border: "2px dashed #6c757d",
              color: "#6c757d",
              backgroundColor: "transparent",
              borderRadius: "6px",
              width: "32%",
              marginTop: "80px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={handleShowForDirectories}
          >
            <i className="bi bi-plus-lg"></i>
            New
          </Button>
        </div>
      </div>

      {/* modal for directories */}
      <Modal show={showForDirectories} onHide={handleCloseForDirectories}>
        <Modal.Header closeButton>
          <Modal.Title>Add new directory</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Directory name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter directory name"
                {...register("directoryName", {
                  required: helperText.directoryName.required,
                  maxLength: helperText.directoryName.maxLength,
                  minLength: helperText.directoryName.minLength,
                })}
              />
              {errors.directoryName && (
                <Form.Text className="text-danger">
                  {errors.directoryName.message}
                </Form.Text>
              )}
            </Form.Group>
            <div className="d-flex justify-content-end gap-3">
              <Button variant="secondary" onClick={handleCloseForDirectories}>
                Close
              </Button>
              <Button variant="primary" type="submit">
                Add Directory
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Sidebar;
