import { useEffect, useState } from "react";

import "./AdminReports.css";

const API = "http://localhost:3000";

function AdminReports() {

    const [vehicles, setVehicles] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [enquiries, setEnquiries] = useState([]);
    const [sales, setSales] = useState([]);

    const [loading, setLoading] = useState(true);

    const adminToken = localStorage.getItem("adminToken");


    /*
    ====================================================
    LOAD REPORT DATA
    ====================================================
    */

    useEffect(() => {

        if (!adminToken) {

            window.location.href = "/admin";

            return;

        }

        loadReports();

    }, []);


    const loadReports = async () => {

        try {

            setLoading(true);

            const headers = {
                Authorization: `Bearer ${adminToken}`
            };


            const [
                vehiclesResponse,
                customersResponse,
                enquiriesResponse,
                salesResponse
            ] = await Promise.all([

                fetch(
                    `${API}/api/vehicles`,
                    { headers }
                ),

                fetch(
                    `${API}/api/customers`,
                    { headers }
                ),

                fetch(
                    `${API}/api/enquiries`,
                    { headers }
                ),

                fetch(
                    `${API}/api/sales`,
                    { headers }
                )

            ]);


            const vehiclesData =
                await vehiclesResponse.json();

            const customersData =
                await customersResponse.json();

            const enquiriesData =
                await enquiriesResponse.json();

            const salesData =
                await salesResponse.json();


            setVehicles(
                Array.isArray(vehiclesData)
                    ? vehiclesData
                    : []
            );

            setCustomers(
                Array.isArray(customersData)
                    ? customersData
                    : []
            );

            setEnquiries(
                Array.isArray(enquiriesData)
                    ? enquiriesData
                    : []
            );

            setSales(
                Array.isArray(salesData)
                    ? salesData
                    : []
            );

        } catch (error) {

            console.error(
                "Error loading reports:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    /*
    ====================================================
    CALCULATIONS
    ====================================================
    */

    const availableVehicles =
        vehicles.filter(
            (vehicle) =>
                String(vehicle.status || "")
                    .toLowerCase() === "available"
        ).length;


    const soldVehicles =
        vehicles.filter(
            (vehicle) =>
                String(vehicle.status || "")
                    .toLowerCase() === "sold"
        ).length;


    const reservedVehicles =
        vehicles.filter(
            (vehicle) =>
                String(vehicle.status || "")
                    .toLowerCase() === "reserved"
        ).length;


    const totalRevenue =
        sales.reduce(
            (total, sale) =>
                total +
                Number(sale.sale_price || 0),
            0
        );


    const formatCurrency = (amount) => {

        return new Intl.NumberFormat(
            "en-ZA",
            {
                style: "currency",
                currency: "ZAR"
            }
        ).format(
            Number(amount || 0)
        );

    };


    const formatDate = (date) => {

        if (!date) {
            return "-";
        }

        return new Date(date).toLocaleDateString(
            "en-ZA",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    /*
    ====================================================
    RECENT SALES
    ====================================================
    */

    const recentSales =
        [...sales]
            .sort(
                (a, b) =>
                    new Date(b.sale_date) -
                    new Date(a.sale_date)
            )
            .slice(0, 5);


    /*
    ====================================================
    LOGOUT
    ====================================================
    */

    const logout = () => {

        localStorage.removeItem(
            "adminToken"
        );

        localStorage.removeItem(
            "adminUser"
        );

        window.location.href = "/admin";

    };


    /*
    ====================================================
    PAGE
    ====================================================
    */

    return (

        <div className="admin-reports-page">

            {/* SIDEBAR */}

            <aside className="admin-sidebar">

                <div className="admin-logo">

                    <h2>
                        Harmony Auto
                    </h2>

                    <span>
                        Admin System
                    </span>

                </div>


                <nav>

                    <a href="/admin/dashboard">
                        Dashboard
                    </a>

                    <a href="/admin/vehicles">
                        Vehicles
                    </a>

                    <a href="/admin/enquiries">
                        Enquiries
                    </a>

                    <a href="/admin/customers">
                        Customers
                    </a>

                    <a href="/admin/sales">
                        Sales
                    </a>

                    <a
                        href="/admin/reports"
                        className="active"
                    >
                        Reports
                    </a>

                    <a href="#">
                        Settings
                    </a>

                </nav>


                <button
                    className="logout-button"
                    onClick={logout}
                >
                    Logout
                </button>

            </aside>


            {/* MAIN CONTENT */}

            <main className="admin-reports-content">

                <div className="reports-header">

                    <div>

                        <h1>
                            Reports
                        </h1>

                        <p>
                            Overview of Harmony Auto
                            Dealership activity.
                        </p>

                    </div>

                    <button
                        className="refresh-button"
                        onClick={loadReports}
                    >
                        Refresh Data
                    </button>

                </div>


                {loading ? (

                    <div className="reports-loading">
                        Loading reports...
                    </div>

                ) : (

                    <>

                        {/* SUMMARY CARDS */}

                        <div className="reports-summary">

                            <div className="report-card">

                                <span>
                                    Total Vehicles
                                </span>

                                <strong>
                                    {vehicles.length}
                                </strong>

                            </div>


                            <div className="report-card">

                                <span>
                                    Available
                                </span>

                                <strong>
                                    {availableVehicles}
                                </strong>

                            </div>


                            <div className="report-card">

                                <span>
                                    Sold
                                </span>

                                <strong>
                                    {soldVehicles}
                                </strong>

                            </div>


                            <div className="report-card">

                                <span>
                                    Reserved
                                </span>

                                <strong>
                                    {reservedVehicles}
                                </strong>

                            </div>


                            <div className="report-card">

                                <span>
                                    Customers
                                </span>

                                <strong>
                                    {customers.length}
                                </strong>

                            </div>


                            <div className="report-card">

                                <span>
                                    Enquiries
                                </span>

                                <strong>
                                    {enquiries.length}
                                </strong>

                            </div>


                            <div className="report-card">

                                <span>
                                    Total Sales
                                </span>

                                <strong>
                                    {sales.length}
                                </strong>

                            </div>


                            <div className="report-card revenue-card">

                                <span>
                                    Total Revenue
                                </span>

                                <strong>
                                    {formatCurrency(
                                        totalRevenue
                                    )}
                                </strong>

                            </div>

                        </div>


                        {/* VEHICLE REPORT */}

                        <section className="report-section">

                            <div className="section-title">

                                <div>

                                    <h2>
                                        Vehicle Overview
                                    </h2>

                                    <p>
                                        Current vehicle
                                        inventory status.
                                    </p>

                                </div>

                            </div>


                            <div className="vehicle-status-grid">

                                <div className="status-box">

                                    <span>
                                        Available Vehicles
                                    </span>

                                    <strong>
                                        {availableVehicles}
                                    </strong>

                                </div>


                                <div className="status-box">

                                    <span>
                                        Sold Vehicles
                                    </span>

                                    <strong>
                                        {soldVehicles}
                                    </strong>

                                </div>


                                <div className="status-box">

                                    <span>
                                        Reserved Vehicles
                                    </span>

                                    <strong>
                                        {reservedVehicles}
                                    </strong>

                                </div>

                            </div>

                        </section>


                        {/* SALES REPORT */}

                        <section className="report-section">

                            <div className="section-title">

                                <div>

                                    <h2>
                                        Recent Sales
                                    </h2>

                                    <p>
                                        Latest recorded
                                        vehicle sales.
                                    </p>

                                </div>

                                <a
                                    href="/admin/sales"
                                    className="section-link"
                                >
                                    View All Sales
                                </a>

                            </div>


                            {recentSales.length === 0 ? (

                                <div className="empty-report">

                                    No sales have been
                                    recorded yet.

                                </div>

                            ) : (

                                <div className="report-table-container">

                                    <table className="report-table">

                                        <thead>

                                            <tr>

                                                <th>
                                                    Vehicle
                                                </th>

                                                <th>
                                                    Customer
                                                </th>

                                                <th>
                                                    Sale Price
                                                </th>

                                                <th>
                                                    Payment
                                                </th>

                                                <th>
                                                    Date
                                                </th>

                                            </tr>

                                        </thead>


                                        <tbody>

                                            {recentSales.map(
                                                (sale) => (

                                                    <tr
                                                        key={
                                                            sale.id
                                                        }
                                                    >

                                                        <td>

                                                            <strong>
                                                                {
                                                                    sale.vehicle_make
                                                                }{" "}
                                                                {
                                                                    sale.vehicle_model
                                                                }
                                                            </strong>

                                                            <small>
                                                                {
                                                                    sale.vehicle_year
                                                                }
                                                            </small>

                                                        </td>


                                                        <td>

                                                            {
                                                                sale.customer_name
                                                            }

                                                        </td>


                                                        <td>

                                                            <strong>
                                                                {formatCurrency(
                                                                    sale.sale_price
                                                                )}
                                                            </strong>

                                                        </td>


                                                        <td>

                                                            {
                                                                sale.payment_method
                                                            }

                                                        </td>


                                                        <td>

                                                            {formatDate(
                                                                sale.sale_date
                                                            )}

                                                        </td>

                                                    </tr>

                                                )
                                            )}

                                        </tbody>

                                    </table>

                                </div>

                            )}

                        </section>


                        {/* CUSTOMER / ENQUIRY REPORT */}

                        <div className="two-column-reports">

                            <section className="report-section">

                                <h2>
                                    Customer Summary
                                </h2>

                                <div className="simple-stat">

                                    <span>
                                        Registered Customers
                                    </span>

                                    <strong>
                                        {customers.length}
                                    </strong>

                                </div>

                            </section>


                            <section className="report-section">

                                <h2>
                                    Enquiry Summary
                                </h2>

                                <div className="simple-stat">

                                    <span>
                                        Total Enquiries
                                    </span>

                                    <strong>
                                        {enquiries.length}
                                    </strong>

                                </div>

                            </section>

                        </div>

                    </>

                )}

            </main>

        </div>

    );

}

export default AdminReports;