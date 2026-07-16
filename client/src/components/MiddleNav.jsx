import { Button, Form, Modal } from "react-bootstrap";
import HamburgerMenu from "./menu/HamburgerMenu.jsx";
import ModalAddTask from "./add task/ModalAddTask.jsx";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/slices/user.slicer.js";
import { useForm } from "react-hook-form";


export default function MiddleNav({ width }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [show, setShow] = useState(false);

  const [showLogout, setShowLogout] = useState(false);

  const handleShowLogout = () => setShowLogout(true);
  const handleCloseLogout = () => setShowLogout(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  function handleLogout() {
    dispatch(logout()); 
    navigate("/login");
  }

    const {
      register,
      handleSubmit,
      formState: { errors },
      reset,
    } = useForm({
      defaultValues: {
        search: "",
      },
    });

      const onSubmit = (data) => {
        navigate(`/search/${data.search}`);
        reset();
      };

  return (
    <>
      <Modal show={showLogout} onHide={handleCloseLogout}>
        <Modal.Header closeButton>
          <Modal.Title>Are you sure you want to log out?</Modal.Title>
        </Modal.Header>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseLogout}>
            Close
          </Button>
          <Button variant="primary" onClick={handleLogout}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <ModalAddTask show={show} handleClose={handleClose} />

      <div className="navbar-for-middle">
        {width < 1000 && <HamburgerMenu />}
        <div className="search-bar search-input">
          <Form className="d-flex" onSubmit={handleSubmit(onSubmit)}>
            <Form.Control
              type="search"
              placeholder="Search Todo"
              className="me-2 "
              aria-label="Search"
              {...register("search")}
            />     
            <Button variant="outline-success" type="submit">Search</Button>
          </Form>
        </div>

        <div className="show-date">
          <h5>{new Date().toDateString().slice(4).replaceAll(" ", ", ")}</h5>
        </div>

        <div className="add-task">
          <Button variant="primary" onClick={handleShow}>
            Add new task
          </Button>
          <Button variant="danger" onClick={handleShowLogout}>
            Logout
          </Button>
        </div>
      </div>
    </>
  );
}
