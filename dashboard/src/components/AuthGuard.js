import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL;

function AuthGuard({ children }) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const goToLogin = () => { window.location.href = FRONTEND_URL + "/login"; };
    axios
      .post(API_URL + "/", {}, { withCredentials: true })
      .then(({ data }) => (data.status ? setAllowed(true) : goToLogin()))
      .catch(goToLogin);
  }, []);

  if (!allowed) return null; // renders nothing until the login is verified
  return children;
}

export default AuthGuard;