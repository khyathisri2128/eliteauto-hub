import { useEffect, useState } from "react";
import {
    collection,
    onSnapshot,
    query,
    where,
} from "firebase/firestore";
import { db } from "../firebase";
import { useApp } from "../context/AppContext";
import SalesBarChart from "./SalesBarChart";
import StockPieChart from "./StockPieChart";

const Dashboard = () => {
    const { user, loading } = useApp();

    const [stats, setStats] = useState({
        carsListed: 0,
        carsSold: 0,
        testDrives: 0,
        brandStock: {},
    });

    /* ================= REAL-TIME LISTENERS ================= */
    useEffect(() => {
        if (!user) return;

        // 🚗 Cars listener
        const unsubCars = onSnapshot(collection(db, "cars"), (snap) => {
            const cars = snap.docs.map((d) => d.data());

            const brandStock = {};
            cars.forEach((car) => {
                brandStock[car.brand] = (brandStock[car.brand] || 0) + 1;
            });

            setStats((prev) => ({
                ...prev,
                carsListed: cars.length,
                brandStock,
            }));
        });

        // 📦 Confirmed car bookings (SALES)
        const soldQuery = query(
            collection(db, "bookings"),
            where("type", "==", "car-booking"),
            where("status", "==", "confirmed")
        );

        const unsubSales = onSnapshot(soldQuery, (snap) => {
            setStats((prev) => ({
                ...prev,
                carsSold: snap.size,
            }));
        });

        // 🚘 Test drive requests
        const testDriveQuery = query(
            collection(db, "bookings"),
            where("type", "==", "test-drive")
        );

        const unsubTestDrives = onSnapshot(testDriveQuery, (snap) => {
            setStats((prev) => ({
                ...prev,
                testDrives: snap.size,
            }));
        });

        return () => {
            unsubCars();
            unsubSales();
            unsubTestDrives();
        };
    }, [user]);

    /* ================= AUTH LOADING ================= */
    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: "60vh" }}>
                <div className="spinner-border text-warning" />
            </div>
        );
    }

    return (
        <div className="container-fluid px-4 mt-4">

            {/* KPI CARDS */}
            <div className="row g-4 mb-4">
                <Kpi title="Cars Listed" value={stats.carsListed} />
                <Kpi title="Cars Sold" value={stats.carsSold} />
                <Kpi title="Test Drives" value={stats.testDrives} />
                <Kpi title="Active Stock" value={stats.carsListed - stats.carsSold} />
            </div>

            {/* CHARTS */}
            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card shadow-sm p-3 h-100">
                        <h5 className="fw-semibold mb-3">Sales Overview</h5>
                        <SalesBarChart stats={stats} />
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm p-3 h-100">
                        <h5 className="fw-semibold mb-3">Stock by Brand</h5>
                        <StockPieChart stats={stats.brandStock} />
                    </div>
                </div>
            </div>

        </div>
    );
};

const Kpi = ({ title, value }) => (
    <div className="col-md-6 col-lg-3">
        <div className="card text-center shadow-sm p-3 h-100">
            <h6 className="text-muted">{title}</h6>
            <h3 className="fw-bold mt-2">{value}</h3>
        </div>
    </div>
);

export default Dashboard;
