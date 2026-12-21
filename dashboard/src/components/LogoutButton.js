import React from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL;

function LogoutButton() {
  const handleLogout = async () => {
    try {
      await axios.post(API_URL + "/logout", {}, { withCredentials: true });
    } catch (err) {
      console.log(err);
    }
    window.location.href = FRONTEND_URL + "/login";
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      style={{ marginLeft: "1rem", padding: "0.3rem 0.8rem", cursor: "pointer" }}
    >
      Logout
    </button>
  );
}

export default LogoutButton;