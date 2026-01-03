import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useApp } from "../context/AppContext";

const MyBookings = () => {
    const { user } = useApp();
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        if (!user) return;

        const fetchBookings = async () => {
            const q = query(
                collection(db, "bookings"),
                where("customerId", "==", user.uid)
            );

            const snap = await getDocs(q);
            setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        };

        fetchBookings();
    }, [user]);

    return (
        <div className="container my-5">
            <h3 className="fw-bold mb-4">My Bookings</h3>

            {bookings.length === 0 ? (
                <p className="text-muted">No bookings yet.</p>
            ) : (
                <div className="row g-4">
                    {bookings.map(b => (
                        <div key={b.id} className="col-md-6 col-lg-4">
                            <div className="card shadow-sm h-100">
                                <img
                                    src={b.carImage}
                                    className="card-img-top"
                                    style={{ height: 180, objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6 className="fw-semibold">{b.carBrand}</h6>
                                    <p className="text-muted text-capitalize">
                                        {b.type.replace("-", " ")}
                                    </p>
                                    <span
                                        className={`badge ${b.status === "confirmed"
                                                ? "bg-success"
                                                : "bg-warning text-dark"
                                            }`}
                                    >
                                        {b.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookings;
