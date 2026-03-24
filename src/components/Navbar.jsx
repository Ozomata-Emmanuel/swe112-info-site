import React from 'react';

function Navbar() {
  return (
    <nav className="bg-linear-to-r from-[#300030] to-purple-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            {/* <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <img src="https://eportal.futminna.edu.ng/ePortal_V2/img/logo.jpg" alt="" className="" />
              <svg className="w-5 h-5 text-purple-900" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.434-3.5 1.196A7.968 7.968 0 005.5 4c1.255 0 2.443.434 3.5 1.196zM4 10.5A7.962 7.962 0 015.5 8.5c1.255 0 2.443.434 3.5 1.196A7.962 7.962 0 015.5 8.5c-1.255 0-2.443.434-3.5 1.196zM13 10.5A7.962 7.962 0 0114.5 8.5c1.255 0 2.443.434 3.5 1.196A7.962 7.962 0 0114.5 8.5c-1.255 0-2.443.434-3.5 1.196zM5.5 12c-1.255 0-2.443.434-3.5 1.196A7.968 7.968 0 005.5 12c1.255 0 2.443.434 3.5 1.196A7.968 7.968 0 005.5 12zM10 6.5c0 .854.235 1.662.648 2.364.32.545.764 1.01 1.276 1.365.505.35 1.078.62 1.688.8.588.174 1.21.271 1.838.271.628 0 1.25-.097 1.838-.271.61-.18 1.183-.45 1.688-.8.512-.355.956-.82 1.276-1.365.413-.702.648-1.51.648-2.364 0-.854-.235-1.662-.648-2.364-.32-.545-.764-1.01-1.276-1.365-.505-.35-1.078-.62-1.688-.8C15.75 2.097 15.128 2 14.5 2c-.628 0-1.25.097-1.838.271-.61.18-1.183.45-1.688.8-.512.355-.956.82-1.276 1.365-.413.702-.648 1.51-.648 2.364z" />
              </svg>
            </div> */}
            <h1 className="text-white text-xl font-bold tracking-tight">
              FUTMSWE-112 Assignment Portal
            </h1>
          </div>
          <div className="hidden md:block">
            <p className="text-purple-200 text-sm">Department of Software Engineering &nbsp;&nbsp; |&nbsp;&nbsp; 100 lvl</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;