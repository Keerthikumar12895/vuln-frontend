import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// interface Props {
//   onToggle: (expanded: boolean) => void;
//   onFilterChange: (filter: string) => void; // ✅ for severity filter
// }
interface Props {
  onToggle: (expanded: boolean) => void;
}

const Sidebar: React.FC<Props> = ({ onToggle }) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    onToggle(expanded);
  }, [expanded]);

  return (
    <aside
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      style={{
        width: expanded ? "220px" : "60px",
        background: "#2b2b2b",
        height: "100%",
        color: "#fff",
        transition: "0.3s ease",
        overflow: "hidden",
        paddingTop: "20px",
      }}
    >
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={liStyle}>
          <Link to="/search" style={linkStyle}>
            <img src="/assets/nist.logo.svg" style={iconStyle1} />
          </Link>
        </li>
      </ul>
    </aside>
  );
};

/* ================= STYLES ================= */

const liStyle: React.CSSProperties = {
  padding: "12px 5px",
  textAlign: "center",
};

const linkStyle: React.CSSProperties = {
  textDecoration: "none",
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
  fontSize: "12px",
};

// const iconStyle: React.CSSProperties = {
//   width: "30px",
//   height: "30px",
//   objectFit: "contain",
//   filter: "brightness(0) invert(1)",
// };

const iconStyle1: React.CSSProperties = {
  width: "50px",
  height: "30px",
  objectFit: "contain",
  filter: "brightness(0) invert(1)",
};

// const filterBtn: React.CSSProperties = {
//   border: "none",
//   color: "#fff",
//   padding: "6px",
//   width: "100%",
//   cursor: "pointer",
// };

export default Sidebar;