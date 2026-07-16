import { Container, Form, Button, Spinner } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerNewUser } from "../redux/slices/user.slicer";
import { useState } from "react";

const helperText = {
  name: {
    required: "Name is required",
    minLength: "your input should more than 2 characters",
    maxLength: "your input should less than 31 characters",
  },
  email: {
    required: "Email is Required",
    pattern: "Invalid Email Address",
  },
  password: {
    required: "password is Required",
    pattern:
      "Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character",
  },
};

const Register = () => {
  const { isLoading, message, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // State to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (values) => {
    try {
      const response = await dispatch(registerNewUser(values)).unwrap();
      alert(response);
      reset();
      navigate("/login");
    } catch (err) {
      alert(err);
      console.error("Registration failed:", err);
    }
  };

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  return (
    <>
      <NavLink to="/login">
        <Button
          variant="primary"
          id="login-signup"
          onClick={() => navigate("/login")}
        >
          Login
        </Button>
      </NavLink>
      <Container className="my-4">
        <Form onSubmit={handleSubmit(onSubmit)} className="m-5">
          <Form.Group className="mb-3">
            <Form.Label>Username:</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your Name"
              {...register("username", {
                required: true,
                maxLength: 30,
                minLength: 3,
              })}
            />
            {errors.name && (
              <Form.Text className="text-danger">
                {helperText.name[errors.name.type]}
              </Form.Text>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email:</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your Email Address"
              {...register("email", {
                required: true,
                pattern: /^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
              })}
            />
            {errors.email && (
              <Form.Text className="text-danger">
                {helperText.email[errors.email.type]}
              </Form.Text>
            )}
          </Form.Group>

          <Form.Group className="mb-3" style={{ position: "relative" }}>
            <Form.Label>Password:</Form.Label>
            <Form.Control
              type={showPassword ? "text" : "password"} // Toggle password visibility
              placeholder="Enter your Password"
              {...register("password", {
                required: true,
                pattern:
                  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
              })}
            />
            {/* 👁️ Eye icon added here to toggle password visibility */}
            <i
              className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
              style={{
                position: "absolute",
                top: "38px",
                right: "10px",
                cursor: "pointer",
                fontSize: "1.2rem",
                color: "#6c757d",
              }}
              onClick={() => setShowPassword((prev) => !prev)}
            />
            {errors.password && (
              <Form.Text className="text-danger">
                {helperText.password[errors.password.type]}
              </Form.Text>
            )}
          </Form.Group>

          <Button variant="primary" type="submit" disabled={isLoading}>
            {isLoading ? (
              <Spinner
                animation="border"
                style={{ width: "25px", height: "25px" }}
              />
            ) : (
              "Sign Up"
            )}
          </Button>
        </Form>
      </Container>
    </>
  );
};

export default Register;