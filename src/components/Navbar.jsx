import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Navbar = () => {
    const { user, profile, loading, logout } = useApp();
    const navigate = useNavigate();

    if (loading) {
        return (
            <nav
                className="navbar elite-navbar sticky-top"
                style={{ height: "70px" }}
            />
        );
    }

    const isDealer = profile?.role === "dealer";
    const isCustomer = profile?.role === "customer";

    // 🔥 AUTO-CLOSE NAVBAR (MOBILE)
    const closeNavbar = () => {
        const nav = document.getElementById("eliteNav");
        if (nav && nav.classList.contains("show")) {
            const bsCollapse = window.bootstrap?.Collapse.getInstance(nav);
            bsCollapse?.hide();
        }
    };

    const handleLogout = async () => {
        await logout();
        closeNavbar();
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark elite-navbar fixed-top">
            <div className="container-fluid px-4">

                {/* LOGO */}
                <Link
                    className="navbar-brand elite-brand"
                    to="/"
                    onClick={closeNavbar}
                >
                    EliteAuto <i className="fas fa-car-side elite-car"></i> Hub
                </Link>

                {/* TOGGLER */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#eliteNav"
                    aria-controls="eliteNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="eliteNav">
                    <ul className="navbar-nav ms-auto gap-lg-4 align-items-lg-center">

                        {/* ================= GUEST ================= */}
                        {!user && (
                            <>
                                <li className="nav-item dropdown">
                                    <button
                                        type="button"
                                        className="nav-link elite-link dropdown-toggle btn btn-link"
                                        data-bs-toggle="dropdown"
                                    >
                                        Register
                                    </button>

                                    <ul className="dropdown-menu elite-dropdown">
                                        <li>
                                            <NavLink
                                                className="dropdown-item"
                                                to="/register/dealer"
                                                onClick={closeNavbar}
                                            >
                                                Dealer
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink
                                                className="dropdown-item"
                                                to="/register/customer"
                                                onClick={closeNavbar}
                                            >
                                                Customer
                                            </NavLink>
                                        </li>
                                    </ul>
                                </li>

                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/login"
                                        onClick={closeNavbar}
                                    >
                                        Login
                                    </NavLink>
                                </li>

                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/about"
                                        onClick={closeNavbar}
                                    >
                                        About Us
                                    </NavLink>
                                </li>
                            </>
                        )}

                        {/* ================= CUSTOMER ================= */}
                        {isCustomer && (
                            <>
                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/models"
                                        onClick={closeNavbar}
                                    >
                                        Models
                                    </NavLink>
                                </li>

                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/my-bookings"
                                        onClick={closeNavbar}
                                    >
                                        My Bookings
                                    </NavLink>
                                </li>

                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/help"
                                        onClick={closeNavbar}
                                    >
                                        <i className="fas fa-question-circle me-1"></i>
                                        Help
                                    </NavLink>
                                </li>

                                <li className="nav-item dropdown">
                                    <button
                                        type="button"
                                        className="nav-link elite-link position-relative btn btn-link"
                                        data-bs-toggle="dropdown"
                                    >
                                        <i className="fas fa-bell"></i>
                                        <span className="badge bg-warning text-dark position-absolute top-0 start-100 translate-middle">
                                            2
                                        </span>
                                    </button>

                                    <ul className="dropdown-menu dropdown-menu-end elite-dropdown">
                                        <li className="dropdown-item">Test drive confirmed</li>
                                        <li className="dropdown-item">New model launched</li>
                                    </ul>
                                </li>

                                <li className="nav-item dropdown">
                                    <button
                                        type="button"
                                        className="btn nav-link profile-trigger"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <div className="profile-avatar">
                                            <i className="fas fa-user"></i>
                                        </div>
                                    </button>

                                    <ul className="dropdown-menu dropdown-menu-end profile-dropdown">
                                        <li className="px-3 py-2">
                                            <div className="fw-semibold">Customer</div>
                                            <small className="text-muted">{user.email}</small>
                                        </li>

                                        <li><hr className="dropdown-divider" /></li>

                                        <li>
                                            <button
                                                className="dropdown-item text-danger fw-semibold"
                                                onClick={handleLogout}
                                            >
                                                <i className="fas fa-sign-out-alt me-2"></i>
                                                Logout
                                            </button>
                                        </li>
                                    </ul>
                                </li>
                            </>
                        )}

                        {/* ================= DEALER ================= */}
                        {isDealer && (
                            <>
                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/dashboard"
                                        onClick={closeNavbar}
                                    >
                                        Dashboard
                                    </NavLink>
                                </li>

                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/inventory"
                                        onClick={closeNavbar}
                                    >
                                        Inventory
                                    </NavLink>
                                </li>

                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link elite-link"
                                        to="/customers-sales"
                                        onClick={closeNavbar}
                                    >
                                        Customers & Sales
                                    </NavLink>
                                </li>

                                <li className="nav-item dropdown">
                                    <button
                                        type="button"
                                        className="nav-link elite-link position-relative btn btn-link"
                                        data-bs-toggle="dropdown"
                                    >
                                        <i className="fas fa-bell"></i>
                                        <span className="badge bg-warning text-dark position-absolute top-0 start-100 translate-middle">
                                            3
                                        </span>
                                    </button>

                                    <ul className="dropdown-menu dropdown-menu-end elite-dropdown">
                                        <li className="dropdown-item">New test drive booked</li>
                                        <li className="dropdown-item">Inventory running low</li>
                                        <li className="dropdown-item">Payment received</li>
                                    </ul>
                                </li>

                                <li className="nav-item dropdown">
                                    <button
                                        type="button"
                                        className="btn nav-link profile-trigger"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <div className="profile-avatar">
                                            <i className="fas fa-user"></i>
                                        </div>
                                    </button>

                                    <ul className="dropdown-menu dropdown-menu-end profile-dropdown">
                                        <li className="px-3 py-2">
                                            <div className="fw-semibold">EliteAuto Motors</div>
                                            <small className="text-muted">{user.email}</small>
                                        </li>

                                        <li><hr className="dropdown-divider" /></li>

                                        <li>
                                            <button
                                                className="dropdown-item text-danger fw-semibold"
                                                onClick={handleLogout}
                                            >
                                                <i className="fas fa-sign-out-alt me-2"></i>
                                                Logout
                                            </button>
                                        </li>
                                    </ul>
                                </li>
                            </>
                        )}

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
