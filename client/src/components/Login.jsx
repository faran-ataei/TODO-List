import { Button, Container, Row, Col, Form, Spinner } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, NavLink } from "react-router-dom";
import { loginUser } from "../redux/slices/user.slicer";
import { useState } from "react"; 


const helperText = {
  email: {
    required: "Email is Required",
    pattern: "Invalid Email Address",
  },
  password: {
    required: "Password is Required",
    pattern: "Minimum eight characters",
  },
};

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isLoading } = useSelector((state) => state.user);

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (values) => {
    try {
      const res = await dispatch(loginUser(values));
      if (res.payload.message) {
        await alert(res.payload.message);
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <>
      <NavLink to="/">
        <Button
          variant="primary"
          id="login-signup"
          onClick={() => navigate("/")}
        >
          Sign up
        </Button>
      </NavLink>

      <Container>
        <Row>
          <Col>
            <Form onSubmit={handleSubmit(onSubmit)} className="m-5">
              <Form.Group className="mb-3">
                <Form.Label>Email:</Form.Label>
                <Form.Control
                  required
                  type="text"
                  placeholder="For example 'admin@admin.com'"
                  {...register("email", {
                    required: true,
                    pattern:
                      /^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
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
                  type={showPassword ? "text" : "password"}
                  placeholder="For example '1234@1234'"
                  {...register("password", {
                    required: true,
                    pattern: /^.{8,}$/,
                  })}
                />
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

              <p className="mt-3">
                Didn’t receive the verification email?{" "}
                <Link to="/resend-verification">Click here to resend</Link>
              </p>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Login;