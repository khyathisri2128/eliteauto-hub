import { useEffect, useState } from "react";
import {
    collection,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import Swal from "sweetalert2";

const CustomersSales = () => {
    const [bookings, setBookings] = useState([]);

    /* ================= ENQUIRIES STATE ================= */
    const [enquiries, setEnquiries] = useState([]);
    const [replyTexts, setReplyTexts] = useState({});

    const fetchBookings = async () => {
        const snap = await getDocs(collection(db, "bookings"));
        setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };

    /* ================= FETCH ENQUIRIES ================= */
    const fetchEnquiries = async () => {
        const snap = await getDocs(collection(db, "enquiries"));
        setEnquiries(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };

    useEffect(() => {
        fetchBookings();
        fetchEnquiries();
    }, []);

    /* ================= CONFIRM BOOKING (NO ALERT) ================= */
    const handleAccept = async (id) => {
        await updateDoc(doc(db, "bookings", id), { status: "confirmed" });
        fetchBookings();
    };

    /* ================= DELETE BOOKING (CONFIRM ONLY) ================= */
    const handleDelete = async (id) => {
        const res = await Swal.fire({
            title: "Delete booking?",
            text: "This action cannot be undone",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            confirmButtonText: "Delete",
        });

        if (!res.isConfirmed) return;

        await deleteDoc(doc(db, "bookings", id));
        fetchBookings();
    };

    /* ================= DEALER REPLY ================= */
    const handleReply = async (id) => {
        if (!replyTexts[id]?.trim()) return;

        await updateDoc(doc(db, "enquiries", id), {
            reply: replyTexts[id],
            repliedAt: new Date(),
        });

        setReplyTexts(prev => ({ ...prev, [id]: "" }));
        fetchEnquiries();
    };

    return (
        <div className="container my-5">
            <h4 className="fw-bold mb-4">Customers & Sales</h4>

            {/* ================= BOOKINGS ================= */}
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>Customer Name</th>
                            <th>Car</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map(b => (
                            <tr key={b.id}>
                                <td>{b.customerName || "Guest Customer"}</td>
                                <td>{b.carBrand}</td>
                                <td className="text-capitalize">
                                    {b.type.replace("-", " ")}
                                </td>
                                <td>
                                    <span
                                        className={`badge ${b.status === "confirmed"
                                            ? "bg-success"
                                            : "bg-warning text-dark"
                                            }`}
                                    >
                                        {b.status}
                                    </span>
                                </td>
                                <td className="text-center">
                                    <div className="d-flex flex-wrap gap-2 justify-content-center">
                                        {b.status === "pending" && (
                                            <button
                                                className="btn btn-sm btn-success"
                                                onClick={() => handleAccept(b.id)}
                                            >
                                                Confirm
                                            </button>
                                        )}

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => handleDelete(b.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ================= CUSTOMER ENQUIRIES ================= */}
            <div className="mt-5">
                <h4 className="fw-bold mb-3">Customer Enquiries</h4>

                {enquiries.length === 0 && (
                    <p className="text-muted">No enquiries yet.</p>
                )}

                {enquiries.map((q) => (
                    <div key={q.id} className="card p-3 mb-3 shadow-sm">
                        <h6 className="fw-semibold">
                            {q.userName} ({q.userEmail})
                        </h6>

                        <p className="mb-2">
                            <strong>Query:</strong> {q.message}
                        </p>

                        {q.reply ? (
                            <p className="text-success mb-0">
                                <strong>Reply:</strong> {q.reply}
                            </p>
                        ) : (
                            <>
                                <textarea
                                    className="form-control mb-2"
                                    rows="2"
                                    placeholder="Type your reply..."
                                    value={replyTexts[q.id] || ""}
                                    onChange={(e) =>
                                        setReplyTexts(prev => ({
                                            ...prev,
                                            [q.id]: e.target.value,
                                        }))
                                    }
                                />
                                <button
                                    className="btn btn-sm btn-dark"
                                    onClick={() => handleReply(q.id)}
                                >
                                    Send Reply
                                </button>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomersSales;
