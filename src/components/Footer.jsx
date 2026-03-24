import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} FUTMSWE-112 Assignment Portal | Course Representative Project
          </p>
          <p className="text-gray-500 text-xs mt-2">
            All student submissions are displayed here for easy access
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;