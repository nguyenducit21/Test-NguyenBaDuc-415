"use client";
import { FaHome, FaSearch, FaUser } from "react-icons/fa";

export default function Navigation() {
    return (
        <nav className="navigation">
            <button><FaHome /></button>
            <button><FaSearch /></button>
            <button><FaUser /></button>
        </nav>
    );
}