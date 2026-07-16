import { Form, Navbar } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addSorter } from "../redux/slices/todo.slicer";

export default function ChangeModel({ index }) {
  const dispatch = useDispatch();

  return (
    <Navbar className="change-model justify-content-between">
      <div>
        <img src="/assets/view-1.svg" alt="" className="image-icon" />

        <img src="/assets/view-2.svg" alt="" className="image-icon" />
      </div>
      <div>
        {index === 0 && (
          <Form.Select
            size="lg"
            onChange={(e) => dispatch(addSorter(e.target.value))}
          >
            <option value="none">Sort by</option>
            <option value="order">Order added</option>
            <option value="earlier">Earlier first</option>
            <option value="later">Later first</option>
            <option value="completed">Completed first</option>
            <option value="uncompleted">Uncompleted first</option>
          </Form.Select>
        )}
      </div>
    </Navbar>
  );
}
