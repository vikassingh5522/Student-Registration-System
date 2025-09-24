import React from "react";
import { NavLink } from "react-router-dom";

const NavLinkItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
  >
    {children}
  </NavLink>
);

export default function Navbar() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl font-bold text-indigo-600">SRS</div>
          <div className="text-sm text-gray-600">Student Registration System</div>
        </div>
        <nav className="flex items-center gap-2">
          <NavLinkItem to="/">Home</NavLinkItem>
          <NavLinkItem to="/course-types">Course Types</NavLinkItem>
          <NavLinkItem to="/courses">Courses</NavLinkItem>
          <NavLinkItem to="/offerings">Offerings</NavLinkItem>
          <NavLinkItem to="/registrations">Registrations</NavLinkItem>
        </nav>
      </div>
    </header>
  );
}
