import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res = await signInWithEmailAndPassword(
                auth,
                form.email,
                form.password
            );

            const userRef = doc(db, "users", res.user.uid);
            const snap = await getDoc(userRef);

            // ❗ SAFETY CHECK
            if (!snap.exists()) {
                Swal.fire(
                    "Profile Missing",
                    "Your account data is missing. Please register again.",
                    "error"
                );
                return;
            }

            Swal.fire("Welcome!", "Login successful", "success");
            navigate("/"); // ✅ Home, navbar decides role

        } catch (err) {
            Swal.fire("Login Failed", err.message, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <h4 className="text-center fw-bold mb-4">Login</h4>

                <form onSubmit={handleLogin} className="row g-3">

                    {/* NAME (LEFT AS IS – NOT USED) */}
                    <div className="col-12">
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>

                    {/* EMAIL */}
                    <div className="col-12">
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Email address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* PASSWORD */}
                    <div className="col-12">
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* BUTTON */}
                    <div className="col-12">
                        <button
                            type="submit"
                            className="btn btn-dark w-100"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Login;
