// import React, {useEffect, useState} from 'react';
// import Sidebar from "../components/Sidebar.jsx";
// import DashboardHeader from "../components/DashboardHeader.jsx";
// import MetricCard from "../components/MetricCard.jsx";
// import RevenueChart from "../components/RevenueChart.jsx";
// import ProfitChart from "../components/ProfitChart.jsx";
// import SessionsChart from "../components/SessionsChart.jsx";
// import ReportsOverview from "../components/ReportsOverview.jsx";
// import RecentOrders from "../components/RecentOrders.jsx";
// import axios from "axios";
//
// const Dashboard = () => {
//
//     const [totalAmount, setTotalAmount] = useState(0);
//     const [plans, setPlans] = useState([]);
//
//     const fetchData = async () => {
//         try {
//             const response = await axios.get("http://localhost:5000/api/financial/plans");
//             console.log(response.data);
//             setPlans(response.data); // This triggers a re-render
//         } catch (e) {
//             console.error("Error fetching financial plans:", e.message);
//         }
//     };
//
//     // Recalculate totalAmount when plans change
//     useEffect(() => {
//         const amt = plans.reduce((sum, plan) => sum + (plan.goalAmount || 0), 0);
//         setTotalAmount(amt);
//     }, [plans]); // This runs every time `plans` updates
//
//     useEffect(() => {
//         fetchData();
//     }, []); // Fetch data once when the component mounts
//
//     return (
//         <div>
//             <div className="app">
//                 <main className="main-content">
//                     <DashboardHeader />
//
//                     <div className="metrics-grid">
//                         {
//                             console.log(totalAmount)
//                         }
//                         <MetricCard icon="eye" title="Total Amount" value={Math.floor(totalAmount / 1000)} change="+6.4%" isPositive={true} />
//                         <MetricCard icon="users" title="Pending" value="23.6" change="-12.5%" isPositive={false} />
//                         <MetricCard icon="user-plus" title="Saved" value="75.6" change="+21.3%" isPositive={true} />
//                         <MetricCard icon="star" title="Revenue" value="2.3" change="+13.9%" isPositive={true} />
//                     </div>
//
//                     <div className="charts-grid">
//                         <div className="revenue-chart-container">
//                             <RevenueChart />
//                         </div>
//                         <div className="side-charts">
//                             <ProfitChart />
//                             <SessionsChart />
//                         </div>
//                     </div>
//
//                     <div className="reports-section">
//                         <ReportsOverview />
//                     </div>
//
//                     <div className="orders-section">
//                         <RecentOrders />
//                     </div>
//                 </main>
//             </div>
//         </div>
//     );
// };
//
// export default Dashboard;


import React, { useEffect, useState } from 'react';
import Sidebar from "../components/Sidebar.jsx";
import DashboardHeader from "../components/DashboardHeader.jsx";
import MetricCard from "../components/MetricCard.jsx";
import RevenueChart from "../components/RevenueChart.jsx";
import ProfitChart from "../components/ProfitChart.jsx";
import SessionsChart from "../components/SessionsChart.jsx";
import ReportsOverview from "../components/ReportsOverview.jsx";
import RecentOrders from "../components/RecentOrders.jsx";
import axios from "axios";

const Dashboard = () => {
    const [totalAmount, setTotalAmount] = useState(() => {
        return localStorage.getItem("totalAmount") ? JSON.parse(localStorage.getItem("totalAmount")) : 0;
    });

    const [plans, setPlans] = useState(() => {
        return localStorage.getItem("plans") ? JSON.parse(localStorage.getItem("plans")) : [];
    });

    const fetchData = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/financial/plans");
            console.log(response.data);
            setPlans(response.data);
            localStorage.setItem("plans", JSON.stringify(response.data));
        } catch (e) {
            console.error("Error fetching financial plans:", e.message);
        }
    };

    useEffect(() => {
        const amt = plans.reduce((sum, plan) => sum + (plan.goalAmount || 0), 0);
        setTotalAmount(amt);
        localStorage.setItem("totalAmount", JSON.stringify(amt));
    }, [plans]);

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            <div className="app">
                <main className="main-content">
                    <DashboardHeader />

                    <div className="metrics-grid">
                        <MetricCard icon="eye" title="Total Amount" value={Math.floor(totalAmount / 1000)} change="+6.4%" isPositive={true} />
                        <MetricCard icon="users" title="Pending" value="23.6" change="-12.5%" isPositive={false} />
                        <MetricCard icon="user-plus" title="Saved" value="75.6" change="+21.3%" isPositive={true} />
                        <MetricCard icon="star" title="Revenue" value="2.3" change="+13.9%" isPositive={true} />
                    </div>

                    <div className="charts-grid">
                        <div className="revenue-chart-container">
                            <RevenueChart />
                        </div>
                        <div className="side-charts">
                            <ProfitChart />
                            <SessionsChart />
                        </div>
                    </div>

                    <div className="reports-section">
                        <ReportsOverview />
                    </div>

                    <div className="orders-section">
                        <RecentOrders />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
