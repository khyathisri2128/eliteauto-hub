import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const Register = () => {
    const { role } = useParams(); // "dealer" or "customer"
    const navigate = useNavigate();

    const [name, setName] = useState(""); // ✅ COMMON NAME
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // ✅ NEW STATES (ADDED – nothing removed)
    const [showroomName, setShowroomName] = useState("");
    const [gstNumber, setGstNumber] = useState("");
    const [mobile, setMobile] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            const uid = userCredential.user.uid;

            await setDoc(doc(db, "users", uid), {
                role: role,
                name: name,
                email: email,

                // ✅ STORED CONDITIONALLY
                showroomName: role === "dealer" ? showroomName : "",
                gstNumber: role === "dealer" ? gstNumber : "",
                mobile: role === "customer" ? mobile : "",

                createdAt: new Date(),
            });

            // 🔥 CRITICAL FIX: LOGOUT AFTER REGISTRATION
            await signOut(auth);

            navigate("/login");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="register-page">
            <div className="register-card">

                <h4 className="text-center mb-4 fw-bold">
                    {role === "dealer" ? "Dealer" : "Customer"} Registration
                </h4>

                <form onSubmit={handleSubmit}>
                    {/* ✅ NAME (BOTH) */}
                    <input
                        className="form-control mb-3"
                        placeholder={role === "dealer" ? "Dealer Name" : "Full Name"}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    {/* DEALER EXTRA */}
                    {role === "dealer" && (
                        <>
                            <input
                                className="form-control mb-3"
                                placeholder="Showroom Name"
                                value={showroomName}
                                onChange={(e) => setShowroomName(e.target.value)}
                                required
                            />
                            <input
                                className="form-control mb-3"
                                placeholder="GST Number"
                                value={gstNumber}
                                onChange={(e) => setGstNumber(e.target.value)}
                                required
                            />
                        </>
                    )}

                    {/* CUSTOMER EXTRA */}
                    {role === "customer" && (
                        <input
                            className="form-control mb-3"
                            placeholder="Mobile Number"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            required
                        />
                    )}

                    <input
                        type="email"
                        className="form-control mb-3"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="btn btn-dark w-100">
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;
