import { Button, Container, Row, Col, Form, Spinner, Alert } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import { resendVerify } from "../../redux/slices/user.slicer";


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

function ResendVerify() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isLoading, error } = useSelector((state) => state.user);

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


  const onSubmit = async (values) => {
    try {
      const res = await dispatch(resendVerify(values));
      if (res.meta.requestStatus === "fulfilled") {
        alert(res.payload.message);
        navigate("/login");
      }
    } catch (error) {
      console.error("Resend verification failed:", error);
    }
  };

  return (
    <>

      <NavLink to="/">
        <Button variant="primary" id="login-signup">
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
                  type="text"
                  placeholder="For example 'admin@admin.com'"
                  {...register("email", {
                    required: true,
                    pattern: /^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/,
                  })}
                />
                {errors.email && (
                  <Form.Text className="text-danger">
                    {helperText.email?.[errors.email?.type]}
                  </Form.Text>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password:</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="For example '1234@1234'"
                  {...register("password", {
                    required: true,
                    pattern: /^.{8,}$/,
                  })}
                />
                {errors.password && (
                  <Form.Text className="text-danger">
                    {helperText.password?.[errors.password?.type]}
                  </Form.Text>
                )}
              </Form.Group>

              {error && (
                <Alert variant="danger" className="mt-3">
                  {typeof error === "string"
                    ? error
                    : error.message || "Something went wrong"}
                </Alert>
              )}
              <Button variant="primary" type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Spinner animation="border" style={{ width: "25px", height: "25px" }} />
                ) : (
                  "Resend Email"
                )}
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default ResendVerify;