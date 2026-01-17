import React from "react";
import { Link, Outlet } from "react-router-dom";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";

function MainLayout() {
    return (
        <div>
            {/* Navbar */}
            <Navbar />
            {/* Navbar end */}

            {/* Outlet */}
            <Outlet />
            {/* Outlet end */}

            {/* Footer */}
            <Footer />
            {/* Footer end */}
        </div>
    );
}

export default MainLayout;
