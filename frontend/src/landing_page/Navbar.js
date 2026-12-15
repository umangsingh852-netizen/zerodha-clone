import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:3002";
const DASHBOARD_URL = "http://localhost:3001";

function Navbar() {
    const [username, setUsername] = useState("");
    const location = useLocation();
    const navigate = useNavigate();

    // Ask the backend who is logged in, on first load and on every page change
    useEffect(() => {
        let cancelled = false;
        const verify = async () => {
            try {
                const { data } = await axios.post(API_URL + "/", {}, { withCredentials: true });
                if (!cancelled) setUsername(data.status ? data.user : "");
            } catch (err) {
                if (!cancelled) setUsername("");
            }
        };
        verify();
        return () => { cancelled = true; };
    }, [location.pathname]);

    const handleLogout = async () => {
        try {
            await axios.post(API_URL + "/logout", {}, { withCredentials: true });
        } catch (err) {
            console.log(err);
        }
        setUsername("");
        navigate("/login");
    };

    return (
        <div className="container p-2">
            <nav className="navbar md:navbar-expand border-bottom bg-white bg-light bg-1">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">
                        <img src='media/images/logo.svg' style={{ width: '25%' }} alt="Logo" />
                    </Link>
                    <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" aria-hidden="true"></span>
                    </button>
                    <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                        <div className="drawer-header">
                            <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                        </div>
                        <div className="drawer-body mb-2 md:mb-0">
                            <form className="hstack gap-2" role="search">
                                <ul className="nav navbar-nav me-auto">
                                    {!username && (
                                        <>
                                            <li className="nav-item">
                                                <Link className="nav-link active" to="/signup">Signup</Link>
                                            </li>
                                            <li className="nav-item">
                                                <Link className="nav-link active" to="/login">Login</Link>
                                            </li>
                                        </>
                                    )}
                                    <li className="nav-item">
                                        <Link className="nav-link active" to="/about">About</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link active" to="/product">Product</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link active" to="/pricing">Pricing</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link active" to="/support">Support</Link>
                                    </li>
                                    {username && (
                                        <>
                                            <li className="nav-item">
                                                <a className="nav-link active" href={DASHBOARD_URL}>Dashboard</a>
                                            </li>
                                            <li className="nav-item">
                                                <span className="nav-link">Hi, {username}</span>
                                            </li>
                                            <li className="nav-item">
                                                <button
                                                    type="button"
                                                    className="nav-link active"
                                                    onClick={handleLogout}
                                                    style={{ background: "none", border: "none", cursor: "pointer" }}
                                                >
                                                    Logout
                                                </button>
                                            </li>
                                        </>
                                    )}
                                </ul>
                            </form>
                        </div>
                    </dialog>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;