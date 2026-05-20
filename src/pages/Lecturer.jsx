// pages/Lecturer.jsx
import React from 'react';

function Lecturer() {
  return (
    <div className="min-h-screen bg-linear-to-br from-[#e8e8e8] via-[#d8d8d8] to-[#c8c8c8] pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Page Header */}
        <div className="mb-12">
          <div className="inline-block">
            <div className="h-px w-16 bg-[#7a7a7a] mb-3"></div>
            <h1 className="text-[#5a5a5a] text-3xl font-light mt-2">Course Lecturer</h1>
          </div>
        </div>

        {/* Lecturer Profile Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-[#e0e0e0] rounded-xl overflow-hidden shadow-sm border border-[#c0c0c0]">
              {/* Image Placeholder */}
              <div className="aspect-square flex items-center justify-center relative">
                <img src="/lecturer.png" alt="" className='w-full h-full object-cover'/>
              </div>
              
              <div className="p-6 text-center border-t border-[#c8c8c8]">
                <p className='text-sm text-gray-700'>
                  Course lecturer information page for SWE112
                </p>
                <h2 className="text-[#2a2a2a] text-xl font-bold">Dr. Solomon A. Adepoju</h2>
                <p className="text-[#5a5a5a] text-sm mt-1">Associate Professor of Computer Science</p>
                <p className="text-[#6a6a6a] text-xs mt-2">Pioneer Head, Department of Artificial Intelligence</p>
                
                <div className="mt-5 pt-4 border-t border-[#c8c8c8]">
                  <a 
                    href="https://sites.google.com/futminna.edu.ng/sa-adepoju"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3a3a3a] text-[#e0e0e0] text-sm hover:bg-[#2a2a2a] transition-all duration-300 rounded-lg"
                  >
                    Personal Website
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Biography & Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Position Card */}
            <div className="bg-[#e8e8e8] p-6 rounded-xl shadow-sm border-l-3 border-[#7a7a7a]">
              <h3 className="text-[#2a2a2a] text-lg font-semibold mb-2">Academic Position</h3>
              <p className="text-[#4a4a4a]">Associate Professor of Computer Science</p>
              <p className="text-[#5a5a5a] text-sm mt-1">Department of Computer Science, Federal University of Technology, Minna</p>
              <p className="text-[#6a6a6a] text-sm mt-2 italic">Pioneer Head of Department, Artificial Intelligence Department</p>
            </div>

            {/* Education */}
            <div className="bg-[#e0e0e0] p-6 rounded-xl shadow-sm">
              <h3 className="text-[#2a2a2a] text-lg font-semibold mb-4">Education</h3>
              <div className="space-y-3">
                {[
                  { degree: "Ph.D. Computer Science", school: "Federal University of Technology, Minna", year: "" },
                  { degree: "M.Sc. Computer Science (Distinction)", school: "University of Ibadan", year: "" },
                  { degree: "B.Tech. Mathematics/Computer Science (Second Class Upper)", school: "Federal University of Technology, Minna", year: "" },
                  { degree: "OND Computer Science (Upper Credit)", school: "Federal Polytechnic, Ede", year: "" }
                ].map((edu, idx) => (
                  <div key={idx} className="flex flex-col pb-3 border-b border-[#c8c8c8] last:border-0">
                    <span className="text-[#2a2a2a] font-medium">{edu.degree}</span>
                    <span className="text-[#5a5a5a] text-sm">{edu.school}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Research Interests */}
            <div className="bg-[#d8d8d8] p-6 rounded-xl shadow-sm">
              <h3 className="text-[#2a2a2a] text-lg font-semibold mb-4">Research Focus</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Human-Computer Interaction",
                  "Usability & Accessibility",
                  "Artificial Intelligence",
                  "Multi-criteria Decision-Making",
                  "Web Mining",
                  "Human-Centered AI",
                  "Usable Privacy & Security"
                ].map((interest, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-[#ececec] text-[#3a3a3a] text-sm rounded-full">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className=" gap-6">
              <div className="bg-[#e8e8e8] p-6 rounded-xl shadow-sm">
                <h3 className="text-[#2a2a2a] text-lg font-semibold mb-4">Professional Affiliations</h3>
                <ul className="space-y-2">
                  {[
                    "SIGCHI-ACM",
                    "Computer Professionals Registration Council (CPN)",
                    "International Society on MCDM",
                    "International Association of CS&T"
                  ].map((member, idx) => (
                    <li key={idx} className="text-[#4a4a4a] text-sm flex items-start gap-2">
                      <span className="text-[#7a7a7a]">▹</span>
                      <span>{member}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* <div className="bg-[#e0e0e0] p-6 rounded-xl shadow-sm">
                <h3 className="text-[#2a2a2a] text-lg font-semibold mb-4">Academic Impact</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-[#ececec] rounded-lg">
                    <p className="text-2xl font-bold text-[#2a2a2a]">70+</p>
                    <p className="text-[#5a5a5a] text-xs mt-1">Publications</p>
                  </div>
                  <div className="text-center p-3 bg-[#ececec] rounded-lg">
                    <p className="text-2xl font-bold text-[#2a2a2a]">18+</p>
                    <p className="text-[#5a5a5a] text-xs mt-1">Years Experience</p>
                  </div>
                  <div className="text-center p-3 bg-[#ececec] rounded-lg">
                    <p className="text-2xl font-bold text-[#2a2a2a]">10+</p>
                    <p className="text-[#5a5a5a] text-xs mt-1">PhD Supervisions</p>
                  </div>
                  <div className="text-center p-3 bg-[#ececec] rounded-lg">
                    <p className="text-2xl font-bold text-[#2a2a2a]">6</p>
                    <p className="text-[#5a5a5a] text-xs mt-1">Masters Graduates</p>
                  </div>
                </div>
              </div> */}
            </div>
            <div className="bg-[#d8d8d8] p-6 rounded-xl shadow-sm">
              <h3 className="text-[#2a2a2a] text-lg font-semibold mb-4">Selected Courses Taught</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  "CPT111 - Intro to Computer",
                  "CPT121 - Programming",
                  "CPT519 - Adv Database",
                  "CPT512 - Current Trends",
                  "CPT718 - HCI",
                  "CPT715 - Research Methodology",
                  "CPT716 - Modelling & Simulation",
                  "Web Technologies",
                  "Software Engineering"
                ].map((course, idx) => (
                  <div key={idx} className="text-[#3a3a3a] text-sm p-2 bg-[#ececec] rounded-lg text-center">
                    {course}
                  </div>
                ))}
              </div>
            </div>

            {/* Teaching */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Lecturer;