// pages/Home.jsx
import { Canvas } from '@react-three/fiber';
import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import NeuralNetwork from '../components/NeuralNetwork';
import { Environment, Stars } from '@react-three/drei';

function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-[#e8e8e8] via-[#d4d4d4] to-[#c0c0c0]">
      
      {/* Hero Section - Smooth Asymmetric Layout */}
      <div className="relative overflow-hidden">
        {/* Soft background accents */}
        <div className="absolute top-0 right-0 w-150 h-150 bg-[#b8b8b8] rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-150 h-150 bg-[#a0a0a0] rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column - Main Content */}
            <div className="space-y-8">
              
              {/* Main Heading */}
              <div>
                <h1 className="text-6xl lg:text-8xl font-bold tracking-tight leading-[1.1]">
                  <span className="text-[#2a2a2a] text-4xl  block">School of Information & Communication Technology</span>
                  {/* <span className="text-[#2a2a2a] text-4xl block border-l-6 border-r-6 rounded-4xl w-fit px-4 my-3">SICT</span> */}
                  <span className="text-[#8a8a8a] text-4xl lg:text-5xl block mt-3 font-light">Software Engineering</span>
                </h1>
              </div>
              
              {/* Description */}
              <div className="border-l-3 border-[#9a9a9a] pl-6">
                <p className="text-[#4a4a4a] text-lg leading-relaxed">
                  Master the principles, methodologies, and tools that drive modern software development. 
                  From theory to practice build real-world skills.
                </p>
              </div>
            
              {/* Breadcrumb / Course Tag */}
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 bg-[#a8a8a8] text-[#3a3a3a] text-xs font-mono tracking-wider rounded-full">SWE112 | Course Rep</span>
                <span className="text-[#6a6a6a] text-sm">•</span>
                <span className="text-[#6a6a6a] text-sm">2025/2026 Session</span>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link 
                  to="/lecturer" 
                  className="group px-8 py-3.5 bg-[#3a3a3a] text-[#e8e8e8] hover:bg-[#2a2a2a] transition-all duration-300 text-sm font-medium tracking-wide flex items-center gap-2"
                >
                  MEET YOUR LECTURER
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link 
                  to="/assignments" 
                  className="px-8 py-3.5 border-2 border-[#8a8a8a] text-[#3a3a3a] hover:border-[#5a5a5a] hover:bg-[#d0d0d0] transition-all duration-300 text-sm font-medium"
                >
                  VIEW ASSIGNMENTS
                </Link>
              </div>
              <p className='text-sm text-gray-500'>
                This is an <b className='text-black'>unofficial</b> student-created informational webpage for SWE112 coursework.
              </p>
            </div>
            
            {/* Right Column - Visual Element */}
            <div className="relative">
              <div className="bg-[#d8d8d8] p-6 rounded-2xl shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="h-20 bg-[#a8a8a8] rounded-lg flex items-center overflow-hidden">
                      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGH9cFcFA2OOY7sXgFXEW-4e085Dp3iVqMqQ&s" className='w-full h-full object-cover' alt="" />
                    </div>
                    <div className="h-32 bg-[#c8c8c8] rounded-lg flex items-center overflow-hidden">
                      <img src="https://media.licdn.com/dms/image/v2/C561BAQEEKFtJ15avlQ/company-background_10000/company-background_10000/0/1584077591416/fut_minna_cover?e=2147483647&v=beta&t=vuj6dZWKjOzGFAMyIu63ewYvHt5l7ssSqbjTjRZIEcI" className='w-[130%] h-[130%] object-cover' alt="" />
                    </div>
                    <div className="h-24 bg-[#b8b8b8] rounded-lg flex items-center overflow-hidden">
                      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAR6VzprSSMGof6bEUGFnnhUeg_K5CwU6CCg&s" className='w-full h-full object-cover' alt="" />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="h-28 bg-[#9a9a9a] rounded-lg flex items-center overflow-hidden">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/FUT.Minna_Lecture_theatre_%28side_view%29_47.jpg" className='w-full h-full object-cover' alt="" />
                    </div>
                    <div className="h-24 bg-[#b0b0b0] rounded-lg flex items-center overflow-hidden">
                      <img src="https://www.njtr.org/ilectures/index_files/fut5.png" className='w-full h-full object-cover' alt="" />
                    </div>
                    <div className="h-30 bg-[#c0c0c0] rounded-lg flex items-center overflow-hidden">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/FUT.Minna_School_of_Environmental_41.jpg/330px-FUT.Minna_School_of_Environmental_41.jpg" className='w-full h-full object-cover' alt="" />
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#7a7a7a] rounded-full blur-2xl opacity-30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Details Section - Balanced Gray Palette */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Intro Cards Row */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#e0e0e0] p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-[#2a2a2a] font-semibold text-lg mb-2">Course Overview</h3>
            <p className="text-[#5a5a5a] text-sm leading-relaxed">
              Introduction to software engineering principles, web technologies, and practical development skills bridging theory with hands-on application.
            </p>
          </div>
          
          <div className="bg-[#d0d0d0] p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-[#2a2a2a] font-semibold text-lg mb-2">Learning Approach</h3>
            <p className="text-[#5a5a5a] text-sm leading-relaxed">
              Blend of theoretical foundations, practical workshops, collaborative projects, and real-world case studies.
            </p>
          </div>
          
          <div className="bg-[#c0c0c0] p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-[#2a2a2a] font-semibold text-lg mb-2">Assessment</h3>
            <p className="text-[#5a5a5a] text-sm leading-relaxed">
              Continuous assessment (40%) + Final examination (60%) including practical projects and assignments.
            </p>
          </div>
        </div>

        {/* Main Course Information */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Course Description - Light Gray */}
          <div className="lg:col-span-2 bg-[#e8e8e8] p-8 rounded-xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-[#7a7a7a]"></div>
              <h2 className="text-[#2a2a2a] text-2xl font-semibold">Course Description</h2>
            </div>
            <p className="text-[#4a4a4a] leading-relaxed mb-4">
              SWE112 introduces students to the fundamental principles of software engineering, 
              web technologies, and practical software development skills. This course serves as 
              the foundation for understanding how professional software is designed, developed, 
              tested, and maintained.
            </p>
            <p className="text-[#5a5a5a] leading-relaxed">
              Students will gain hands-on experience with modern development tools, version control 
              systems, and web technologies while learning to apply engineering principles to software 
              creation. The course emphasizes both individual skill development and collaborative teamwork.
            </p>
          </div>

          {/* Quick Facts - Mid Gray */}
          <div className="bg-[#d8d8d8] p-8 rounded-xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-[#8a8a8a]"></div>
              <h2 className="text-[#2a2a2a] text-xl font-semibold">Course Info</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#b8b8b8]">
                <span className="text-[#5a5a5a] text-sm">Course Code</span>
                <span className="text-[#2a2a2a] font-mono font-semibold">SWE 112</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-[#b8b8b8]">
                <span className="text-[#5a5a5a] text-sm">Credit Units</span>
                <span className="text-[#2a2a2a] font-semibold">3</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-[#b8b8b8]">
                <span className="text-[#5a5a5a] text-sm">Department</span>
                <span className="text-[#2a2a2a] text-sm font-medium">Software Engineering</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-[#b8b8b8]">
                <span className="text-[#5a5a5a] text-sm">Faculty</span>
                <span className="text-[#2a2a2a] text-sm font-medium">SICT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#5a5a5a] text-sm">Level</span>
                <span className="text-[#2a2a2a] text-sm font-medium">100 Level</span>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Outcomes - linear with varied grays */}
        <div className="bg-linear-to-r from-[#e0e0e0] via-[#d4d4d4] to-[#c8c8c8] p-8 rounded-xl shadow-sm mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-[#6a6a6a]"></div>
            <h2 className="text-[#2a2a2a] text-2xl font-semibold">What You'll Learn</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              "Understand the fundamentals of how the internet works",
              "Learn the basic structure and components of websites",
              "Create simple web pages using HTML",
              "Style web pages with CSS for better design and layout",
              "Understand common web technologies and browsers",
              "Build responsive and beginner-friendly web page layouts",
              "Apply basic design principles to improve user experience",
              "Develop foundational skills for further web development learning"
            ].map((outcome, idx) => (
              <div key={idx} className="flex items-start gap-3 group hover:translate-x-1 transition-transform">
                <div className="w-5 h-5 bg-[#7a7a7a] rounded-full flex items-center justify-center mt-0.5 group-hover:bg-[#5a5a5a] transition-colors">
                  <div className="w-1.5 h-1.5 bg-[#e0e0e0] rounded-full"></div>
                </div>
                <span className="text-[#3a3a3a] text-sm leading-relaxed">{outcome}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Course Structure - Interactive Cards */}
        {/* <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-[#7a7a7a]"></div>
            <h2 className="text-[#2a2a2a] text-2xl font-semibold">Course Structure</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { 
                week: "Weeks 1-3", 
                topic: "Software Engineering Fundamentals", 
                subtopics: ["SDLC Models", "Requirements", "Planning"],
                bg: "bg-[#e8e8e8]"
              },
              { 
                week: "Weeks 4-6", 
                topic: "Web Technologies & HTML/CSS", 
                subtopics: ["HTML5", "CSS3", "Responsive Design"],
                bg: "bg-[#ddd]"
              },
              { 
                week: "Weeks 7-9", 
                topic: "JavaScript & Frontend Dev", 
                subtopics: ["ES6+", "DOM Manipulation", "React Basics"],
                bg: "bg-[#d2d2d2]"
              },
              { 
                week: "Weeks 10-12", 
                topic: "Version Control & Projects", 
                subtopics: ["Git/GitHub", "Team Collaboration", "Final Project"],
                bg: "bg-[#c7c7c7]"
              }
            ].map((item, idx) => (
              <div key={idx} className={`${item.bg} p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer`}>
                <p className="text-[#5a5a5a] text-xs font-mono mb-2 tracking-wide">{item.week}</p>
                <h3 className="text-[#2a2a2a] font-semibold text-lg mb-3">{item.topic}</h3>
                <div className="space-y-1">
                  {item.subtopics.map((sub, subIdx) => (
                    <p key={subIdx} className="text-[#6a6a6a] text-xs">• {sub}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Additional Resources Section
        <div className="mt-16 pt-8 border-t border-[#b0b0b0]">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#d8d8d8] p-6 rounded-xl flex items-center justify-between group hover:bg-[#cecece] transition-colors">
              <div>
                <h3 className="text-[#2a2a2a] font-semibold">Course Materials</h3>
                <p className="text-[#5a5a5a] text-sm">Syllabus, slides, and resources</p>
              </div>
              <div className="text-2xl group-hover:translate-x-1 transition-transform">→</div>
            </div>
            <div className="bg-[#d0d0d0] p-6 rounded-xl flex items-center justify-between group hover:bg-[#c4c4c4] transition-colors">
              <div>
                <h3 className="text-[#2a2a2a] font-semibold">Lab Sessions</h3>
                <p className="text-[#5a5a5a] text-sm">Practical hands-on workshops</p>
              </div>
              <div className="text-2xl group-hover:translate-x-1 transition-transform">→</div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default Home;