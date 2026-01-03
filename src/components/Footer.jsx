import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="elite-footer pt-5 mt-5">

            <div className="container">
                <div className="row gy-4">

                    {/* BRAND / ABOUT */}
                    <div className="col-md-4">
                        <h5 className="fw-bold mb-3">EliteAuto Hub</h5>
                        <p className="text-muted small">
                            EliteAuto Hub is India’s trusted luxury car
                            dealership platform offering premium vehicles,
                            verified dealers, and a seamless buying experience.
                        </p>
                    </div>

                    {/* QUICK LINKS */}
                    <div className="col-md-2 col-6">
                        <h6 className="fw-semibold mb-3">Legal</h6>
                        <ul className="list-unstyled small">
                            <li className="mb-2">
                                <Link to="/privacy" className="footer-link">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/cookies" className="footer-link">
                                    Cookies Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div className="col-md-3 col-6">
                        <h6 className="fw-semibold mb-3">Contact Us</h6>
                        <ul className="list-unstyled small text-muted">
                            <li className="mb-2">
                                📞 Landline: <strong>040-4567-8901</strong>
                            </li>
                            <li className="mb-2">
                                ✉️ support@eliteautohub.com
                            </li>
                            <li>
                                📍 Hyderabad, India
                            </li>
                        </ul>
                    </div>

                    {/* SOCIAL MEDIA */}
                    <div className="col-md-3 text-center">
                        <h6 className="fw-semibold mb-3">Follow Us</h6>

                        <div className="d-flex justify-content-center gap-3">
                            <a href="#" className="social-icon">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" className="social-icon">
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="#" className="social-icon">
                                <i className="bi bi-twitter-x"></i>
                            </a>
                            <a href="#" className="social-icon">
                                <i className="bi bi-linkedin"></i>
                            </a>
                        </div>
                    </div>


                </div>

                {/* COPYRIGHT */}
                <div className="border-top border-secondary mt-4 pt-3 text-center small text-muted">
                    © {new Date().getFullYear()} EliteAuto Hub. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
