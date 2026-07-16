import React, { useState } from "react";
import "./HamburgerMenu.css";
import { Button } from "react-bootstrap";
import Sidebar from "../Nav";
export default function HamburgerMenu() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  return (
    <>
      {isSidebarOpen ? (
        <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
          <Button className="close-btn" onClick={toggleSidebar}>
            <i className="bi bi-x-lg"></i>
          </Button>
          <Sidebar />
        </div>
      ) : (
        <Button className="hamburger-btn" onClick={toggleSidebar}>
          <i className="bi bi-list"></i>
        </Button>
      )}
    </>
  );
}


