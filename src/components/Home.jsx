import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const [cars, setCars] = useState([]);
    const navigate = useNavigate();

    /* ================= FETCH CARS ================= */
    useEffect(() => {
        const fetchCars = async () => {
            const snap = await getDocs(collection(db, "cars"));
            setCars(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        };
        fetchCars();
    }, []);

    /* ================= INIT CARD CAROUSELS ================= */
    useEffect(() => {
        if (!window.bootstrap) return;

        cars.forEach((car) => {
            const el = document.getElementById(`cardCarousel-${car.id}`);
            if (el) {
                new window.bootstrap.Carousel(el, {
                    interval: 3000,
                    pause: "hover",
                    touch: true,
                    ride: "carousel",
                    wrap: true,
                });
            }
        });
    }, [cars]);

    return (
        <div className="container-fluid p-0">

            {/* ================= CAR CARDS WITH IMAGE SLIDER ================= */}
            <div className="container my-5">
                <h3 className="text-center fw-bold mb-4">
                    Explore Our Luxury Collection
                </h3>

                <div className="row g-4">
                    {cars.map((car) => (
                        <div key={car.id} className="col-md-6 col-lg-4">
                            <div
                                className="card h-100 shadow-sm car-card"
                                onClick={() => navigate(`/cars/${car.id}`)}
                                style={{
                                    cursor: "pointer",
                                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-6px)";
                                    e.currentTarget.style.boxShadow =
                                        "0 20px 40px rgba(0,0,0,0.2)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)";
                                    e.currentTarget.style.boxShadow = "";
                                }}
                            >
                                {/* ================= IMAGE SLIDER ================= */}
                                <div
                                    id={`cardCarousel-${car.id}`}
                                    className="carousel slide"
                                    data-bs-ride="carousel"
                                    data-bs-interval="3000"
                                    data-bs-pause="hover"
                                    data-bs-touch="true"
                                >
                                    <div className="carousel-inner">
                                        {car.images?.map((img, index) => (
                                            <div
                                                key={index}
                                                className={`carousel-item ${index === 0 ? "active" : ""}`}
                                            >
                                                <img
                                                    src={img}
                                                    className="d-block w-100 car-card-img"
                                                    alt={car.brand}
                                                    style={{
                                                        height: "220px",
                                                        objectFit: "cover",
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* ================= CARD BODY ================= */}
                                <div className="card-body d-flex flex-column">
                                    <h5 className="fw-semibold">{car.brand}</h5>

                                    <div className="text-muted d-flex gap-3 mb-2">
                                        <span>
                                            <i
                                                className={`bi ${car.fuelType === "electric"
                                                        ? "bi-leaf"
                                                        : "bi-fuel-pump"
                                                    } me-1`}
                                            />
                                            {car.fuelType}
                                        </span>
                                        <span>
                                            <i className="bi bi-gear me-1" />
                                            {car.transmission}
                                        </span>
                                    </div>

                                    <h6 className="fw-bold">{car.price}</h6>

                                    <button
                                        className="btn btn-dark mt-auto w-100"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/cars/${car.id}`);
                                        }}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ================= BMW-STYLE COMPARE SECTION ================= */}
            <div className="container my-5">
                <h2 className="text-center fw-bold mb-5">
                    Compare Our Electric Cars
                </h2>

                <div className="row g-4">
                    {cars
                        .filter(car => car.fuelType === "electric")
                        .slice(0, 3)
                        .map(car => (
                            <div key={car.id} className="col-12 col-md-6 col-lg-4">
                                <div className="text-center h-100">
                                    <img
                                        src={car.images?.[0]}
                                        alt={car.brand}
                                        className="img-fluid mb-3"
                                        style={{ maxHeight: "180px", objectFit: "contain" }}
                                    />

                                    <h4 className="fw-semibold">{car.brand}</h4>

                                    <ul className="list-unstyled text-muted mt-3">
                                        <li className="mb-2">✓ Electric Powertrain</li>
                                        <li className="mb-2">✓ Automatic Transmission</li>
                                        <li className="mb-2">✓ Premium Interior</li>
                                        <li className="fw-bold text-dark mt-3">
                                            {car.price}
                                        </li>
                                    </ul>

                                    <button
                                        className="btn btn-outline-dark mt-3"
                                        onClick={() => navigate(`/cars/${car.id}`)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

            {/* ================= ELITE INFO CARDS ================= */}
            <section className="elite-info-section py-5">
                <div className="container">
                    <div className="row g-4">

                        {/* CARD 1 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="elite-info-card gradient-one"
                                onClick={() => navigate("/about")}
                                style={{ cursor: "pointer" }}
                            >
                                <div className="elite-icon">
                                    <i className="bi bi-people-fill"></i>
                                </div>
                                <h3>Happy & Trusted Customers</h3>
                                <p>
                                    Thousands of satisfied luxury car buyers trust
                                    EliteAuto Hub for transparency, reliability, and
                                    premium customer experience.
                                </p>
                                <span className="elite-link">Discover more →</span>
                            </div>
                        </div>

                        {/* CARD 2 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="elite-info-card gradient-two"
                                onClick={() => navigate("/about")}
                                style={{ cursor: "pointer" }}
                            >
                                <div className="elite-icon">
                                    <i className="bi bi-award-fill"></i>
                                </div>
                                <h3>India’s Most Certified Platform</h3>
                                <p>
                                    ★★★★★ rated luxury car dealership platform with
                                    verified vehicles, certified dealers, and
                                    industry-leading standards.
                                </p>
                                <span className="elite-link">Discover more →</span>
                            </div>
                        </div>

                        {/* CARD 3 */}
                        <div className="col-lg-4 col-md-12">
                            <div
                                className="elite-info-card gradient-three"
                                onClick={() => navigate("/about")}
                                style={{ cursor: "pointer" }}
                            >
                                <div className="elite-icon">
                                    <i className="bi bi-gem"></i>
                                </div>
                                <h3>Why Choose EliteAuto Hub</h3>
                                <p>
                                    Expert guidance, transparent pricing, and a
                                    seamless luxury car buying journey — all in
                                    one trusted platform.
                                </p>
                                <span className="elite-link">Learn why →</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
