import { Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const StockPieChart = ({ stats }) => {

    /* ================= AGGREGATE BY BRAND ================= */
    const brandTotals = {};

    Object.entries(stats).forEach(([model, count]) => {
        const brand = model.split(" ")[0]; // BMW X5 → BMW

        brandTotals[brand] = (brandTotals[brand] || 0) + count;
    });

    const labels = Object.keys(brandTotals);
    const values = Object.values(brandTotals);
    const total = values.reduce((a, b) => a + b, 0);

    const data = {
        labels,
        datasets: [
            {
                data: values,
                backgroundColor: [
                    "#2563eb", // BMW
                    "#facc15", // Audi
                    "#dc2626", // Bugatti
                    "#16a34a", // Rolls-Royce
                    "#0ea5e9", // Toyota
                    "#a855f7", // Others
                ],
                borderWidth: 0,
                hoverOffset: 20,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "70%",
        plugins: {
            legend: {
                position: "bottom",
                labels: {
                    padding: 14,
                    boxWidth: 14,
                    font: {
                        size: 12,
                        weight: "500",
                    },
                },
            },
            tooltip: {
                callbacks: {
                    label: (ctx) => {
                        const value = ctx.raw;
                        const percent = ((value / total) * 100).toFixed(1);
                        return `${ctx.label}: ${value} cars (${percent}%)`;
                    },
                },
            },
        },
        animation: {
            animateRotate: true,
            duration: 900,
            easing: "easeOutQuart",
        },
    };

    return (
        <div
            style={{
                position: "relative",
                height: "300px",
                width: "100%",
            }}
        >
            <Doughnut data={data} options={options} />

            {/* CENTER KPI */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    textAlign: "center",
                    pointerEvents: "none",
                }}
            >
                <small className="text-muted">Total Stock</small>
                <h4 className="fw-bold mb-0">{total}</h4>
            </div>
        </div>
    );
};

export default StockPieChart;
