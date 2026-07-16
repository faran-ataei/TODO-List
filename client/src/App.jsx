import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Image } from "react-bootstrap";
import { v4 as uuid } from "uuid";

import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import Nav from "./components/Nav.jsx";
import MiddleNav from "./components/MiddleNav.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

import AllTasks from "./components/pages/AllTasks.jsx";
import ImportantTasks from "./components/pages/ImportantTasks.jsx";
import CompletedTasks from "./components/pages/CompletedTasks.jsx";
import UncompletedTasks from "./components/pages/UncompletedTasks.jsx";
import DirectoriesTasks from "./components/pages/DirectoriesTasks.jsx";
import SearchTasksWithBoundary from "./components/pages/SearchTasks.jsx"; 

import Register from "./components/RegisterUser.jsx";
import Login from "./components/Login.jsx";
import ResendVerify from "./components/pages/ResendVerify.jsx";

import { addTask, getUserAllTasks } from "./redux/slices/todo.slicer.js";

function App() {
  const dispatch = useDispatch();
  const [size, setSize] = useState(window.innerWidth);

  const authentication = useSelector((state) => state.user.isAuthenticating);
  const user = useSelector((state) => state.user.user);

  useEffect(() => {
    const fetchTasks = async () => {
      const result = await dispatch(getUserAllTasks());

      if (result.payload?.task && Array.isArray(result.payload.task)) {
        result.payload.task.forEach((task) => {
          dispatch(
            addTask({
              ...task,
              _id: task._id || uuid(),
            })
          );
        });
      }
    };

    if (authentication) {
      fetchTasks();
    }
  }, [dispatch, authentication]);

  useEffect(() => {
    const handleResize = () => setSize(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <BrowserRouter>
      {authentication ? (
        <>
          <div className="top-navbar">{size > 1000 && <Nav />}</div>
          <div className="middle-navbar">
            <MiddleNav width={size} />
            <Routes>
              <Route
                path="/"
                element={
                  <ErrorBoundary>
                    <AllTasks />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/important"
                element={
                  <ErrorBoundary>
                    <ImportantTasks />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/completed"
                element={
                  <ErrorBoundary>
                    <CompletedTasks />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/uncompleted"
                element={
                  <ErrorBoundary>
                    <UncompletedTasks />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/:directory/tasks"
                element={
                  <ErrorBoundary>
                    <DirectoriesTasks />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/search/:task"
                element={<SearchTasksWithBoundary />} 
              />
              <Route path="/login" element={<Navigate to="/" />} />
              <Route path="/register" element={<Navigate to="/" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </>
      ) : (
        <>
          <div className="navbar-for-middle">
            <div className="parent-of-logo">
              <Image src="/webIcon.png" alt="" className="web-icon" />
              <h3>Todo List</h3>
            </div>

            <div className="show-date">
              <h5>{new Date().toDateString().slice(4).replaceAll(" ", ", ")}</h5>
            </div>

            <div className="add-task"></div>
          </div>
          <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/resend-verification" element={<ResendVerify />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </>
      )}
    </BrowserRouter>
  );
}

export default App;