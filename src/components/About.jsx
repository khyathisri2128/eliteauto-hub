import { useEffect } from "react";

const About = () => {
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }, []);

    return (
        <div className="page-wrapper">

            {/* ================= HERO ================= */}
            <section className="about-hero text-white text-center">
                <div className="container py-5">
                    <h1 className="fw-bold">About EliteAuto Hub</h1>
                    <p className="mt-3 text-light">
                        Redefining the luxury car buying experience
                    </p>
                    <p className="mt-4 text-light small opacity-75">
                        Trusted by premium dealers • Verified listings • Seamless booking
                    </p>

                </div>
            </section>

            {/* ================= CONTENT ================= */}
            <section className="container my-5">
                <div className="row align-items-center g-5">
                    <div className="col-md-6">
                        <h3 className="fw-semibold mb-3">Who We Are</h3>
                        <p className="text-muted">
                            EliteAuto Hub is a premium online platform designed for luxury
                            automobile enthusiasts. We specialize in offering high-end cars
                            from world-class brands, providing customers with a seamless
                            digital experience to explore, compare, and book test drives.
                        </p>

                        <p className="text-muted">
                            Our mission is to bridge the gap between luxury car dealerships
                            and customers by offering a modern, transparent, and efficient
                            way to interact with premium vehicles.
                        </p>
                    </div>

                    <div className="col-md-6">
                        <img
                            src="https://uncrate.com/p/2022/03/22-land-rover-defender-urbanight.jpg"
                            alt="Luxury Car"
                            className="img-fluid rounded shadow"
                        />
                    </div>
                </div>
            </section>

            {/* ================= FEATURES ================= */}
            <section className="bg-light py-5">
                <div className="container">
                    <div className="row text-center g-4">

                        <div className="col-md-4">
                            <div className="feature-card h-100">
                                <div className="feature-icon">
                                    <i className="bi bi-gem"></i>
                                </div>
                                <h5 className="fw-bold mt-3">Luxury Collection</h5>
                                <p className="text-muted">
                                    Explore premium cars from top global brands.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="feature-card h-100">
                                <div className="feature-icon">
                                    <i className="bi bi-calendar-check"></i>
                                </div>
                                <h5 className="fw-bold mt-3">Book Test Drives</h5>
                                <p className="text-muted">
                                    Schedule test drives online with ease and convenience.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="feature-card h-100">
                                <div className="feature-icon">
                                    <i className="bi bi-shield-check"></i>
                                </div>
                                <h5 className="fw-bold mt-3">Trusted Dealers</h5>
                                <p className="text-muted">
                                    Work with verified dealers for a secure buying experience.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* ================= CAR GALLERY ================= */}
            <section className="container my-5">
                <h3 className="text-center fw-semibold mb-4">
                    Experience Luxury
                </h3>

                <div className="row g-4">
                    <div className="col-md-4">
                        <img
                            src="https://www.supercarclub.pl/wp-content/uploads/2021/11/Porsche-911-992-TurboS.jpg"
                            className="img-fluid rounded shadow"
                            alt="Luxury Car"
                        />
                    </div>

                    <div className="col-md-4">
                        <img
                            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
                            className="img-fluid rounded shadow"
                            alt="Luxury Car"
                        />
                    </div>

                    <div className="col-md-4">
                        <img
                            src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068"
                            className="img-fluid rounded shadow"
                            alt="Luxury Car"
                        />
                    </div>
                </div>
            </section>

        </div>
    );
};

export default About;
