// import React from "react";
// import { Link } from 'react-router-dom'

export const Navbar = () => {
    interface PageName {
        name: string;
    }

    const handlePageChange = (event:PageName):void => {
        
    }
    return (
        <div className="">
            <nav className="bg-brand-90">
                <ul className="flex justify-between">
                    <li className="inline-block px-4">
                        <a>Dashboard</a>
                    </li>
                    <li className="inline-block px-4">
                        <a>Saved</a>
                    </li>
                    <li className="inline-block px-4">
                        <a>Login</a>
                    </li>
                </ul>
            </nav>
        </div>
    )
}