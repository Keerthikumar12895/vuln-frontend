import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "../../styles/layout.css";

const Layout = ({ children }: any) => {
  // const [filter, setFilter] = useState("ALL");
  const [expanded, setExpanded] = useState(false); // ✅ ADD

  return (
    <div className="layout">
      <Navbar />

      <div className="layout-body">
        <Sidebar onToggle={setExpanded} />

        <div
          className="content"
          style={{
            marginLeft: expanded ? "220px" : "60px", // ✅ FIX
          }}
        >
          {typeof children === "function"
            ? children
            : children}
        </div>
      </div>
    </div>
  );
};

export default Layout;