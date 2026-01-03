import { useEffect, useState } from "react";
import { addDoc, collection, serverTimestamp, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useApp } from "../context/AppContext";
import Swal from "sweetalert2";

const Help = () => {
    const { user, profile } = useApp();
    const [message, setMessage] = useState("");

    /* ================= CUSTOMER ENQUIRIES ================= */
    const [myEnquiries, setMyEnquiries] = useState([]);

    const fetchMyEnquiries = async () => {
        if (!user) return;

        const q = query(
            collection(db, "enquiries"),
            where("userId", "==", user.uid)
        );

        const snap = await getDocs(q);
        setMyEnquiries(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };

    useEffect(() => {
        fetchMyEnquiries();
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!message.trim()) {
            Swal.fire("Empty message", "Please enter your query", "warning");
            return;
        }

        try {
            await addDoc(collection(db, "enquiries"), {
                userId: user.uid,
                userName: profile?.name || "Customer",
                userEmail: user.email,
                message,
                reply: "",
                createdAt: serverTimestamp(),
            });

            setMessage("");
            Swal.fire("Sent!", "Your enquiry has been sent", "success");
            fetchMyEnquiries(); // ✅ refresh replies
        } catch (err) {
            Swal.fire("Error", err.message, "error");
        }
    };

    return (
        <div className="container my-5">
            <h3 className="fw-bold mb-4 text-center">Help & Support</h3>

            {/* ================= ENQUIRY FORM ================= */}
            <div className="card shadow-sm p-4 mb-5">
                <h5 className="fw-semibold mb-3">Send us your query</h5>

                <form onSubmit={handleSubmit}>
                    <textarea
                        className="form-control mb-3"
                        rows="4"
                        placeholder="Write your question or issue..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />

                    <button className="btn btn-dark">
                        Submit Enquiry
                    </button>
                </form>
            </div>

            {/* ================= MY ENQUIRIES & REPLIES ================= */}
            <div className="mb-5">
                <h5 className="fw-semibold mb-3">My Enquiries</h5>

                {myEnquiries.length === 0 && (
                    <p className="text-muted">You have not sent any enquiries yet.</p>
                )}

                {myEnquiries.map((q) => (
                    <div key={q.id} className="card p-3 mb-3 shadow-sm">
                        <p className="mb-2">
                            <strong>Your Question:</strong> {q.message}
                        </p>

                        {q.reply ? (
                            <p className="text-success mb-0">
                                <strong>Dealer Reply:</strong> {q.reply}
                            </p>
                        ) : (
                            <p className="text-muted mb-0">
                                Waiting for dealer response...
                            </p>
                        )}
                    </div>
                ))}
            </div>

            {/* ================= FAQ SECTION ================= */}
            <div className="mt-5">
                <h4 className="fw-bold mb-4 text-center">
                    Frequently Asked Questions
                </h4>

                <div className="accordion" id="faqAccordion">

                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button"
                                data-bs-toggle="collapse"
                                data-bs-target="#faq1"
                            >
                                How do I book a test drive?
                            </button>
                        </h2>
                        <div id="faq1" className="accordion-collapse collapse show">
                            <div className="accordion-body">
                                Select a car, click on “Book Test Drive”, and choose your preferred date.
                            </div>
                        </div>
                    </div>

                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button collapsed"
                                data-bs-toggle="collapse"
                                data-bs-target="#faq2"
                            >
                                Are all cars verified?
                            </button>
                        </h2>
                        <div id="faq2" className="accordion-collapse collapse">
                            <div className="accordion-body">
                                Yes. All listed vehicles are verified and certified by authorized dealers.
                            </div>
                        </div>
                    </div>

                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button collapsed"
                                data-bs-toggle="collapse"
                                data-bs-target="#faq3"
                            >
                                Can I cancel a booking?
                            </button>
                        </h2>
                        <div id="faq3" className="accordion-collapse collapse">
                            <div className="accordion-body">
                                Yes, bookings can be cancelled from “My Bookings” before confirmation.
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Help;
