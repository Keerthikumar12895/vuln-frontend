import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import API from "../../api/apiClient";
import "../../styles/navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  /* ================= CLOSE MENU ================= */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ================= LOGOUT ================= */
  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  /* ================= CHANGE PASSWORD ================= */
  const handleChangePassword = async () => {
    if (!passwordForm.current_password || !passwordForm.new_password) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await API.post("/auth/change-password/", {
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password,
      });

      setMessage("✅ Password updated successfully");

      setTimeout(() => {
        setShowPasswordModal(false);
        setPasswordForm({
          current_password: "",
          new_password: "",
        });
        setMessage("");
      }, 1200);

    } catch (err: any) {
      setMessage(
        err?.response?.data?.message ||
        "❌ Failed to change password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <div className="navbar-left">
          <img
            src="/assets/logo.png"
            className="nav-icon"
            onClick={() => navigate("/dashboard")}
          />
          <h2>Vulnerability Portal</h2>
        </div>

        <div className="navbar-right" ref={menuRef}>

          <Link to="/search">
            <img src="/assets/search.png" className="nav-icon1" />
          </Link>

          <img
            src="/assets/power-button.png"
            className="nav-icon1"
            onClick={() => setShowMenu(!showMenu)}
          />

          {/* DROPDOWN */}
          {showMenu && (
            <div className="dropdown">
              <div
                className="dropdown-item"
                onClick={() => {
                  setShowMenu(false);
                  setShowPasswordModal(true);
                }}
              >
                🔐 Change Password
              </div>

              <div
                className="dropdown-item logout"
                onClick={handleLogout}
              >
                🚪 Logout
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ================= MODAL ================= */}
      {showPasswordModal && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h3>Change Password</h3>

            {message && (
              <p className={message.includes("✅") ? "success" : "error"}>
                {message}
              </p>
            )}

            <input
              type="password"
              placeholder="Current Password"
              value={passwordForm.current_password}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  current_password: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="New Password"
              value={passwordForm.new_password}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  new_password: e.target.value,
                })
              }
            />

            <div className="modal-actions">
              <button onClick={() => setShowPasswordModal(false)}>
                Cancel
              </button>

              <button onClick={handleChangePassword} disabled={loading}>
                {loading ? "Updating..." : "Update"}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;