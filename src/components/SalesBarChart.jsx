import { Bar } from "react-chartjs-2";

const SalesBarChart = ({ stats }) => {
    const data = {
        labels: ["Cars Listed", "Cars Sold"],
        datasets: [
            {
                label: "Count",
                data: [stats.carsListed, stats.carsSold],
                backgroundColor: ["#2563eb", "#16a34a"],
            },
        ],
    };

    return <Bar data={data} options={{ responsive: true }} />;
};

export default SalesBarChart;
