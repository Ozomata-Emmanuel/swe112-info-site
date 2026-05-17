// components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-linear-to-t from-[#c8c8c8] to-[#d8d8d8] border-t border-[#b0b0b0] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Program Info */}
          <div>
            <h3 className="text-[#2a2a2a] text-sm font-semibold uppercase tracking-wider mb-4">Program</h3>
            <div className="space-y-1">
              <p className="text-[#4a4a4a] text-sm">B.Eng Software Engineering</p>
              <p className="text-[#5a5a5a] text-sm">Level 100</p>
              <p className="text-[#5a5a5a] text-sm">Faculty of SICT</p>
              <p className="text-[#5a5a5a] text-sm">Federal University of Technology, Minna</p>
            </div>
          </div>

          {/* Course Info */}
          <div>
            <h3 className="text-[#2a2a2a] text-sm font-semibold uppercase tracking-wider mb-4">Course</h3>
            <div className="space-y-1">
              <p className="text-[#4a4a4a] text-sm font-mono">SWE 112</p>
              <p className="text-[#5a5a5a] text-sm">Introduction to Web Technologies</p>
              <p className="text-[#5a5a5a] text-sm">Software Engineering Fundamentals</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#2a2a2a] text-sm font-semibold uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-[#5a5a5a] text-sm hover:text-[#2a2a2a] transition-colors flex items-center gap-2">→ Course Details</Link></li>
              <li><Link to="/lecturer" className="text-[#5a5a5a] text-sm hover:text-[#2a2a2a] transition-colors flex items-center gap-2">→ Meet the Lecturer</Link></li>
              <li><Link to="/assignments" className="text-[#5a5a5a] text-sm hover:text-[#2a2a2a] transition-colors flex items-center gap-2">→ View Assignments</Link></li>
            </ul>
          </div>

          {/* Institution */}
          <div>
            <h3 className="text-[#2a2a2a] text-sm font-semibold uppercase tracking-wider mb-4">Institution</h3>
            <div className="space-y-1">
              <p className="text-[#4a4a4a] text-sm">Federal University of Technology</p>
              <p className="text-[#5a5a5a] text-sm">Minna, Niger State</p>
              <div className="pt-3 mt-2 border-t border-[#b0b0b0]">
                <p className="text-[#6a6a6a] text-xs">&copy; {new Date().getFullYear()} SWE112 Cohort</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;