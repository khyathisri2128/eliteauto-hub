import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    doc,
    getDoc,
    addDoc,
    collection,
    serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { useApp } from "../context/AppContext";
import Swal from "sweetalert2";

const CarDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, profile } = useApp(); // ✅ profile added

    const [car, setCar] = useState(null);
    const [activeImg, setActiveImg] = useState(0);

    useEffect(() => {
        const fetchCar = async () => {
            const snap = await getDoc(doc(db, "cars", id));
            if (snap.exists()) {
                setCar({ id: snap.id, ...snap.data() });
            }
        };
        fetchCar();
    }, [id]);

    const isDealer = profile?.role === "dealer"; // ✅ dealer check

    const createBooking = async (type) => {
        if (!user) {
            Swal.fire("Login Required", "Please login first", "warning");
            navigate("/login");
            return;
        }

        if (isDealer) return; // 🔒 HARD BLOCK (extra safety)

        try {
            const userRef = doc(db, "users", user.uid);
            const userSnap = await getDoc(userRef);

            const customerName = userSnap.exists()
                ? userSnap.data().name
                : "Guest Customer";

            await addDoc(collection(db, "bookings"), {
                carId: car.id,
                carBrand: car.brand,
                carImage: car.images?.[0],
                type,
                customerId: user.uid,
                customerEmail: user.email,
                customerName: customerName,
                status: "pending",
                createdAt: serverTimestamp(),
            });

            Swal.fire("Request Sent", "Dealer has been notified", "success");
            navigate("/my-bookings");
        } catch (err) {
            Swal.fire("Error", err.message, "error");
        }
    };

    if (!car) return <p className="text-center mt-5">Loading...</p>;

    return (
        <div className="container my-5">

            {/* ================= MAIN DETAILS ================= */}
            <div className="row g-4 align-items-start">

                {/* IMAGE GALLERY */}
                <div className="col-lg-6">
                    <img
                        src={car.images?.[activeImg]}
                        className="img-fluid rounded shadow mb-3 w-100"
                        alt={car.brand}
                    />

                    <div className="d-flex gap-2 flex-wrap">
                        {car.images?.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt=""
                                className={`rounded ${activeImg === i ? "border border-warning" : ""
                                    }`}
                                style={{
                                    width: 80,
                                    height: 60,
                                    objectFit: "cover",
                                    cursor: "pointer",
                                }}
                                onClick={() => setActiveImg(i)}
                            />
                        ))}
                    </div>
                </div>

                {/* DETAILS */}
                <div className="col-lg-6">
                    <h2 className="fw-bold">{car.brand}</h2>

                    <div className="text-muted my-2">
                        <span className="me-4">
                            <i className="bi bi-fuel-pump me-2"></i>
                            {car.fuelType}
                        </span>
                        <span>
                            <i className="bi bi-gear me-2"></i>
                            {car.transmission}
                        </span>
                    </div>

                    <h4 className="fw-semibold mt-3">{car.price}</h4>

                    <p className="text-muted mt-3">{car.description}</p>

                    {/* ✅ BUY NOW (DISABLED FOR DEALER) */}
                    <button
                        className="btn btn-dark btn-lg mt-3 w-100"
                        disabled={isDealer}
                        style={{
                            cursor: isDealer ? "not-allowed" : "pointer",
                            opacity: isDealer ? 0.6 : 1,
                        }}
                        title={isDealer ? "Dealers cannot buy cars" : ""}
                        onClick={() => createBooking("car-booking")}
                    >
                        Buy Now
                    </button>
                </div>

            </div>

            {/* ================= CTA SECTION ================= */}
            <section
                className="mt-5 position-relative text-white d-flex align-items-end"
                style={{
                    backgroundImage: `url(${car.images?.[0]})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "420px",
                    borderRadius: "12px",
                    overflow: "hidden",
                }}
            >
                {/* OVERLAY */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{ background: "rgba(0,0,0,0.65)" }}
                />

                {/* CONTENT */}
                <div className="position-relative container pb-4">
                    <div className="row">
                        <div className="col-lg-6 text-center text-lg-start">
                            <h2 className="fw-bold text-white mb-3">
                                Experience this car in real life
                            </h2>

                            {/* ✅ TEST DRIVE (DISABLED FOR DEALER) */}
                            <button
                                className="btn btn-warning btn-lg px-5"
                                disabled={isDealer}
                                style={{
                                    cursor: isDealer ? "not-allowed" : "pointer",
                                    opacity: isDealer ? 0.6 : 1,
                                }}
                                title={isDealer ? "Dealers cannot book test drives" : ""}
                                onClick={() => createBooking("test-drive")}
                            >
                                Book a Test Drive
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default CarDetails;
