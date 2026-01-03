import { useEffect, useRef, useState } from "react";
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc,
    serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import Swal from "sweetalert2";

const CLOUD_NAME = "dtlmctelw";
const UPLOAD_PRESET = "luxury-cars";

/* ================= LOW STOCK CONFIG ================= */
const LOW_STOCK_THRESHOLD = 3;

const Inventory = () => {
    const [cars, setCars] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [images, setImages] = useState([]);
    const [uploading, setUploading] = useState(false);
    const formRef = useRef(null);

    const [form, setForm] = useState({
        brand: "",
        fuelType: "",
        transmission: "",
        priceValue: "",
        priceUnit: "Cr",
        stock: "",
        description: "",
    });

    const carsRef = collection(db, "cars");

    /* ================= FETCH ================= */
    const fetchCars = async () => {
        const snap = await getDocs(carsRef);
        setCars(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    };

    useEffect(() => {
        fetchCars();
    }, []);

    /* ================= LOW STOCK CARS ================= */
    const lowStockCars = cars.filter(
        (car) => car.stock <= LOW_STOCK_THRESHOLD
    );

    /* ================= IMAGE UPLOAD (UNLIMITED) ================= */
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);

        try {
            const data = new FormData();
            data.append("file", file);
            data.append("upload_preset", UPLOAD_PRESET);

            const res = await fetch(
                `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
                { method: "POST", body: data }
            );

            const result = await res.json();
            if (result.error) throw new Error(result.error.message);

            setImages((prev) => [...prev, result.secure_url]);
        } catch (err) {
            Swal.fire("Upload Error", err.message, "error");
        } finally {
            setUploading(false);
            e.target.value = "";
        }
    };

    /* ================= REMOVE IMAGE ================= */
    const handleRemoveImage = (index) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    /* ================= ADD / UPDATE ================= */
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!editingId && images.length === 0) {
            Swal.fire("Error", "Upload at least one image", "warning");
            return;
        }

        const price = `₹ ${form.priceValue} ${form.priceUnit}`;

        const payload = {
            brand: form.brand,
            fuelType: form.fuelType,
            transmission: form.transmission,
            price,
            stock: Number(form.stock),
            description: form.description,
            images,
        };

        try {
            if (editingId) {
                await updateDoc(doc(db, "cars", editingId), payload);
                Swal.fire("Updated", "Car updated successfully", "success");
                setEditingId(null);
            } else {
                await addDoc(carsRef, { ...payload, createdAt: serverTimestamp() });
                Swal.fire("Added", "Car added successfully", "success");
            }

            setForm({
                brand: "",
                fuelType: "",
                transmission: "",
                priceValue: "",
                priceUnit: "Cr",
                stock: "",
                description: "",
            });

            setImages([]);
            fetchCars();
        } catch (err) {
            Swal.fire("Error", err.message, "error");
        }
    };

    /* ================= EDIT ================= */
    const handleEdit = (car) => {
        setEditingId(car.id);
        setImages(car.images || []);

        let priceValue = "";
        let priceUnit = "Cr";

        if (car.price) {
            const cleaned = car.price.replace("₹", "").trim();
            const parts = cleaned.split(" ");
            priceValue = parts[0] || "";
            priceUnit = parts[1] || "Cr";
        }

        setForm({
            brand: car.brand || "",
            fuelType: car.fuelType || "",
            transmission: car.transmission || "",
            priceValue,
            priceUnit,
            stock: car.stock || "",
            description: car.description || "",
        });

        setTimeout(() => {
            formRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    };

    /* ================= DELETE ================= */
    const handleDelete = async (id) => {
        await deleteDoc(doc(db, "cars", id));
        fetchCars();
        Swal.fire("Deleted", "Car deleted successfully", "success");
    };

    return (
        <div className="container-fluid px-4 mt-4">

            {/* ================= LOW STOCK ALERT ================= */}
            {lowStockCars.length > 0 && (
                <div
                    className="alert alert-warning alert-dismissible fade show"
                    role="alert"
                >
                    <strong>⚠️ Low Stock Reminder</strong>
                    <div className="mt-2">
                        The following cars are running low on stock:
                        <ul className="mb-0 mt-2">
                            {lowStockCars.map((car) => (
                                <li key={car.id}>
                                    <strong>{car.brand}</strong> — Only {car.stock} left
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="alert"
                        aria-label="Close"
                    ></button>
                </div>
            )}

            {/* ================= FORM ================= */}
            <div ref={formRef} className="card p-4 shadow-sm mb-4">
                <h4 className="mb-3">{editingId ? "Update Car" : "Add New Car"}</h4>

                <form className="row g-3" onSubmit={handleSubmit}>

                    <div className="col-md-4">
                        <input
                            className="form-control"
                            placeholder="Brand"
                            value={form.brand}
                            onChange={(e) => setForm({ ...form, brand: e.target.value })}
                            required
                        />
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select"
                            value={form.fuelType}
                            onChange={(e) => setForm({ ...form, fuelType: e.target.value })}
                            required
                        >
                            <option value="">Fuel Type</option>
                            <option>petrol</option>
                            <option>diesel</option>
                            <option>electric</option>
                        </select>
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select"
                            value={form.transmission}
                            onChange={(e) =>
                                setForm({ ...form, transmission: e.target.value })
                            }
                            required
                        >
                            <option value="">Transmission</option>
                            <option>manual</option>
                            <option>automatic</option>
                        </select>
                    </div>

                    {/* PRICE */}
                    <div className="col-md-4">
                        <div className="input-group">
                            <span className="input-group-text">₹</span>
                            <input
                                type="number"
                                className="form-control"
                                placeholder="Amount"
                                value={form.priceValue}
                                onChange={(e) =>
                                    setForm({ ...form, priceValue: e.target.value })
                                }
                                required
                            />
                            <select
                                className="form-select"
                                value={form.priceUnit}
                                onChange={(e) =>
                                    setForm({ ...form, priceUnit: e.target.value })
                                }
                            >
                                <option>Cr</option>
                                <option>Lakh</option>
                            </select>
                        </div>
                    </div>

                    {/* IMAGE UPLOAD */}
                    <div className="col-md-4">
                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            onChange={handleImageUpload}
                            disabled={uploading}
                        />
                        <small className="text-muted">
                            {images.length} images uploaded
                        </small>

                        <div className="row g-2 mt-2">
                            {images.map((img, i) => (
                                <div className="col-6 col-md-3 col-lg-2" key={i}>
                                    <div className="position-relative">
                                        <img
                                            src={img}
                                            alt="Car"
                                            className="img-fluid rounded shadow-sm"
                                            style={{
                                                height: 90,
                                                objectFit: "cover",
                                                width: "100%",
                                            }}
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-danger btn-sm position-absolute top-0 end-0"
                                            style={{ padding: "2px 6px", fontSize: "12px" }}
                                            onClick={() => handleRemoveImage(i)}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-md-4">
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Stock"
                            value={form.stock}
                            onChange={(e) => setForm({ ...form, stock: e.target.value })}
                            required
                        />
                    </div>

                    <div className="col-md-12">
                        <textarea
                            className="form-control"
                            rows="3"
                            placeholder="Description"
                            value={form.description}
                            onChange={(e) =>
                                setForm({ ...form, description: e.target.value })
                            }
                            required
                        />
                    </div>

                    <div className="col-md-3">
                        <button className="btn btn-dark w-100">
                            {editingId ? "Update Car" : "Add Car"}
                        </button>
                    </div>

                </form>
            </div>

            {/* ================= HISTORY TABLE ================= */}
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>Brand</th>
                            <th>Fuel</th>
                            <th>Transmission</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cars.map((car) => (
                            <tr key={car.id}>
                                <td>{car.brand}</td>
                                <td>{car.fuelType}</td>
                                <td>{car.transmission}</td>
                                <td>{car.price}</td>
                                <td>{car.stock}</td>
                                <td className="d-flex gap-2">
                                    <button
                                        className="btn btn-sm btn-outline-primary"
                                        onClick={() => handleEdit(car)}
                                    >
                                        Update
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={() => handleDelete(car.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default Inventory;
