import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Link } from "react-router-dom";

const Models = () => {
    const [cars, setCars] = useState([]);
    const [filteredCars, setFilteredCars] = useState([]);

    const [brandQuery, setBrandQuery] = useState("");
    const [fuel, setFuel] = useState("");
    const [transmission, setTransmission] = useState("");
    const [loading, setLoading] = useState(true);

    /* ================= FETCH CARS ================= */
    useEffect(() => {
        const fetchCars = async () => {
            const snap = await getDocs(collection(db, "cars"));
            const list = snap.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
            }));

            setCars(list);
            setFilteredCars(list);
            setLoading(false);
        };

        fetchCars();
    }, []);

    /* ================= FILTER LOGIC ================= */
    useEffect(() => {
        let result = cars;

        if (brandQuery.trim()) {
            result = result.filter(car =>
                car.brand.toLowerCase().includes(brandQuery.toLowerCase())
            );
        }

        if (fuel) {
            result = result.filter(car => car.fuelType === fuel);
        }

        if (transmission) {
            result = result.filter(car => car.transmission === transmission);
        }

        setFilteredCars(result);
    }, [brandQuery, fuel, transmission, cars]);

    //for sliding car images in cards//
    useEffect(() => {
        if (!window.bootstrap) return;

        filteredCars.forEach((car) => {
            const el = document.getElementById(`modelCarousel-${car.id}`);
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
    }, [filteredCars]);

    return (
        <div className="container-fluid px-4 py-4">

            {/* ================= FILTER BAR ================= */}
            <div className="card shadow-sm p-3 mb-4">
                <div className="row g-3 align-items-center">

                    <div className="col-md-4">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by brand (BMW, Audi...)"
                            value={brandQuery}
                            onChange={(e) => setBrandQuery(e.target.value)}
                        />
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select"
                            value={fuel}
                            onChange={(e) => setFuel(e.target.value)}
                        >
                            <option value="">Fuel Type</option>
                            <option value="petrol">Petrol</option>
                            <option value="diesel">Diesel</option>
                            <option value="electric">Electric</option>
                        </select>
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select"
                            value={transmission}
                            onChange={(e) => setTransmission(e.target.value)}
                        >
                            <option value="">Transmission</option>
                            <option value="automatic">Automatic</option>
                            <option value="manual">Manual</option>
                        </select>
                    </div>

                </div>
            </div>

            {/* ================= CONTENT ================= */}
            {loading ? (
                <p className="text-center text-muted">Loading cars...</p>
            ) : filteredCars.length === 0 ? (
                <div className="text-center py-5">
                    <h5 className="fw-semibold">
                        No car matches your filter
                    </h5>
                    <p className="text-muted">
                        If updated, we will get back to you.
                    </p>
                </div>
            ) : (
                <div className="row g-4">
                    {filteredCars.map((car) => (
                        <div className="col-sm-6 col-lg-4" key={car.id}>

                            {/* 🔥 CARD CLICKABLE */}
                            <Link
                                to={`/cars/${car.id}`}
                                className="text-decoration-none text-dark"
                            >
                                <div
                                    className="card h-100 shadow-sm"
                                    style={{
                                        transition: "all 0.3s ease",
                                        cursor: "pointer",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "translateY(-6px)";
                                        e.currentTarget.style.boxShadow =
                                            "0 14px 35px rgba(0,0,0,0.15)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.boxShadow =
                                            "0 .125rem .25rem rgba(0,0,0,.075)";
                                    }}
                                >

                                    {/* ================= IMAGE SLIDER ================= */}
                                    <div
                                        id={`modelCarousel-${car.id}`}
                                        className="carousel slide"
                                        data-bs-ride="carousel"
                                        data-bs-interval="3000"
                                        data-bs-touch="true"
                                        data-bs-pause="hover"
                                    >
                                        <div className="carousel-inner">
                                            {car.images?.map((img, index) => (
                                                <div
                                                    key={index}
                                                    className={`carousel-item ${index === 0 ? "active" : ""}`}
                                                >
                                                    <img
                                                        src={img}
                                                        alt={car.brand}
                                                        className="d-block w-100"
                                                        style={{
                                                            height: "220px",
                                                            objectFit: "cover",
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* ================= BODY ================= */}
                                    <div className="card-body d-flex flex-column">
                                        <h5 className="fw-semibold">
                                            {car.brand}
                                        </h5>

                                        <div className="d-flex gap-4 mb-2 text-muted align-items-center">

                                            <span className="d-flex align-items-center gap-1">
                                                <i
                                                    className={`bi ${car.fuelType === "electric"
                                                        ? "bi-leaf-fill text-success"
                                                        : "bi-fuel-pump-fill"
                                                        }`}
                                                ></i>
                                                <small className="text-capitalize">
                                                    {car.fuelType}
                                                </small>
                                            </span>

                                            <span className="d-flex align-items-center gap-1">
                                                <i
                                                    className={`bi ${car.transmission === "automatic"
                                                        ? "bi-gear-fill"
                                                        : "bi-gear"
                                                        }`}
                                                ></i>
                                                <small className="text-capitalize">
                                                    {car.transmission}
                                                </small>
                                            </span>

                                        </div>

                                        <p className="fw-bold mb-3">
                                            {car.price}
                                        </p>

                                        {/* BUTTON KEPT (NO CHANGE) */}
                                        <span className="btn btn-outline-dark mt-auto">
                                            View Details
                                        </span>
                                    </div>

                                </div>
                            </Link>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Models;
