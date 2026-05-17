import { useState, useMemo, useRef, useEffect } from "react";
import { students } from "../data/students";
import {
  FaCheckCircle,
  FaHourglassHalf,
  FaEye,
  FaTimes,
  FaChevronDown,
  FaTh,
  FaThList,
  FaBorderAll,
} from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { TiArrowUnsorted } from "react-icons/ti";
import { TiArrowSortedUp } from "react-icons/ti";
import { TiArrowSortedDown } from "react-icons/ti";

// Custom Dropdown Component
const CustomDropdown = ({
  value,
  onChange,
  options,
  placeholder,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const selectedOption = options.find((opt) => opt.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white text-sm sm:text-base flex items-center justify-between"
      >
        <span className={!selectedOption ? "text-gray-500" : "text-gray-900"}>
          {displayText}
        </span>
        <FaChevronDown
          size={14}
          className={`text-gray-400 transition-transform duration-200 ml-10 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto animate-fadeIn">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={`w-full text-left px-4 py-2 hover:bg-purple-50 transition-colors text-sm ${
                value === option.value
                  ? "bg-purple-50 text-purple-700 font-medium"
                  : "text-gray-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Items Per Page Dropdown Component
const ItemsPerPageDropdown = ({ value, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const selectedOption = options.find((opt) => opt.value === value);
  const displayText = selectedOption ? selectedOption.label : "20";

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white text-sm flex items-center gap-2"
      >
        <span>{displayText}</span>
        <FaChevronDown
          size={10}
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg min-w-20 overflow-y-auto animate-fadeIn">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={`w-full text-left px-3 py-2 hover:bg-purple-50 transition-colors text-sm ${
                value === option.value
                  ? "bg-purple-50 text-purple-700 font-medium"
                  : "text-gray-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
import React from 'react'

const Assignments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState({
    key: "fullName",
    direction: "asc",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayType, setDisplayType] = useState("list"); // 'grid', 'list', 'card'

  const submittedCount = students.filter((s) => s.submitted).length;
  const totalCount = students.length;
  const submissionPercentage = Math.round((submittedCount / totalCount) * 100);

  const statusOptions = [
    { value: "all", label: "All Students" },
    { value: "submitted", label: "Submitted Only" },
    { value: "not-submitted", label: "Not Submitted Only" },
  ];

  const itemsPerPageOptions = [
    { value: 10, label: "10" },
    { value: 20, label: "20" },
    { value: 50, label: "50" },
    { value: 100, label: "100" },
    { value: 170, label: "All" },
  ];

  const displayTypeOptions = [
    { value: "grid", label: "Grid", icon: FaTh },
    { value: "list", label: "List", icon: FaThList },
    { value: "card", label: "Card", icon: FaBorderAll },
  ];

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
    setCurrentPage(1);
  };

  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students.filter((student) => {
      const matchesSearch =
        student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.stuID.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (student.matricNo &&
          student.matricNo
            .toLowerCase()
            .replace(/[-/]/g, "")
            .includes(searchTerm.toLowerCase().replace(/[-/]/g, "")));

      const matchesStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "submitted"
            ? student.submitted
            : statusFilter === "not-submitted"
              ? !student.submitted
              : true;

      return matchesSearch && matchesStatus;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (!aValue) aValue = "";
        if (!bValue) bValue = "";

        if (aValue < bValue) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [searchTerm, statusFilter, sortConfig]);

  const totalPages = Math.ceil(filteredAndSortedStudents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentStudents = filteredAndSortedStudents.slice(startIndex, endIndex);

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <TiArrowUnsorted />;
    return sortConfig.direction === "asc" ? <TiArrowSortedUp /> : <TiArrowSortedDown />;
  };

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const openModal = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
    document.body.style.overflow = "unset";
  };

  // Desktop List View (Original Table)
  const renderDesktopListView = () => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-linear-to-r from-purple-50 to-purple-100 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                S/N
              </th>
              <th
                onClick={() => requestSort("fullName")}
                className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#552c7d] transition-colors"
              >
                <div className="flex items-center gap-1">
                  Full Name {getSortIcon("fullName")}
                </div>
              </th>
              <th
                onClick={() => requestSort("stuID")}
                className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#552c7d] transition-colors"
              >
                <div className="flex items-center gap-1">
                  Student ID {getSortIcon("stuID")}
                </div>
              </th>
              <th
                onClick={() => requestSort("matricNo")}
                className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-[#552c7d] transition-colors"
              >
                <div className="flex items-center gap-1">
                  Matric Number {getSortIcon("matricNo")}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentStudents.map((student, index) => (
              <tr
                key={student.id}
                className="hover:bg-purple-50 transition-colors duration-150"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {startIndex + index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {student.fullName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-600 font-mono">
                    {student.stuID.replace(
                      /^(.{3}).*(.{1})$/,
                      (_, first, last) => `${first}${"*".repeat(student.stuID.length - 5)}${last}`
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-mono">
                    {student.matricNo ? (
                      <span className="text-gray-900">
                        {student.matricNo.replace(/-/g, "/")}
                      </span>
                    ) : (
                      <span className="text-gray-400 italic">
                        2025/1/------SW
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {student.submitted ? (
                    <span className="px-2 py-1 inline-flex items-center gap-1 text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      <FaCheckCircle size={12} />
                      Submitted
                    </span>
                  ) : (
                    <span className="px-2 py-1 inline-flex items-center gap-1 text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-600">
                      <FaHourglassHalf size={12} />
                      Not Submitted
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {student.submitted && student.matricNo ? (
                    <a
                      href={`/assignments/${student.matricNo}/index.html`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-1 bg-[#552c7d] text-white text-sm font-medium rounded-md hover:bg-purple-700 transition-colors"
                    >
                      View Assignment
                      <FaEye className="ml-1" size={14} />
                    </a>
                  ) : (
                    <button
                      disabled
                      className="inline-flex items-center px-3 py-1 bg-gray-300 text-gray-500 text-sm font-medium rounded-md cursor-not-allowed"
                    >
                      No Submission
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Minimal List View for Small Screens
  const renderMinimalListView = () => (
    <div className="divide-y divide-gray-200">
      {currentStudents.map((student, index) => (
        <div
          key={student.id}
          onClick={() => openModal(student)}
          className="py-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors px-2"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-gray-400 font-mono">
                #{startIndex + index + 1}
              </span>
              {student.submitted ? (
                <FaCheckCircle className="text-green-500" size={12} />
              ) : (
                <FaHourglassHalf className="text-gray-400" size={12} />
              )}
            </div>
            <p className="text-sm font-medium text-gray-900 truncate">
              {student.fullName}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-gray-500 font-mono">
                {student.stuID}
              </span>
              <span className="text-xs text-gray-300">•</span>
              <span className="text-xs text-gray-500 font-mono">
                {student.matricNo ? student.matricNo.replace(/-/g, "/") : "—"}
              </span>
            </div>
          </div>
          <div className="ml-4 shrink-0">
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );

  // Grid View for Small Screens
  const renderGridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {currentStudents.map((student, index) => (
        <div
          key={student.id}
          onClick={() => openModal(student)}
          className="bg-white rounded-xl shadow-sm p-3 cursor-pointer hover:shadow-md transition-all border border-gray-100"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-400 font-mono">
                #{startIndex + index + 1}
              </span>
              {student.submitted ? (
                <FaCheckCircle className="text-green-500" size={12} />
              ) : (
                <FaHourglassHalf className="text-gray-400" size={12} />
              )}
            </div>
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                student.submitted
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {student.submitted ? "Done" : "Pending"}
            </span>
          </div>
          
          <h3 className="font-medium text-gray-900 text-sm mb-1 truncate">
            {student.fullName}
          </h3>
          
          <div className="mt-2 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">ID:</span>
              <span className="font-mono text-gray-700">{student.stuID}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Matric:</span>
              <span className="font-mono text-gray-700 truncate max-w-24">
                {student.matricNo
                  ? student.matricNo.replace(/-/g, "/")
                  : "—"}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // Card View for Small Screens (Original)
  const renderCardView = () => (
    <div className="space-y-3">
      {currentStudents.map((student, index) => (
        <div
          key={student.id}
          onClick={() => openModal(student)}
          className="bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-lg transition-shadow active:scale-98"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-gray-500 font-mono">
                  #{startIndex + index + 1}
                </span>
                {student.submitted ? (
                  <FaCheckCircle className="text-green-500" size={14} />
                ) : (
                  <FaHourglassHalf className="text-gray-400" size={14} />
                )}
              </div>
              <h3 className="font-semibold text-gray-900 text-base mb-1">
                {student.fullName}
              </h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded">
                  {student.matricNo
                    ? student.matricNo.replace(/-/g, "/")
                    : "No Matric No"}
                </span>
              </div>
            </div>
            <div className="ml-3">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
          <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-500">
              Student ID: {student.stuID}
            </span>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                student.submitted
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {student.submitted ? "Submitted" : "Pending"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );

  // Modal Component
  const StudentModal = () => {
    if (!selectedStudent) return null;

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-xs bg-opacity-50 animate-fadeIn"
        onClick={closeModal}
      >
        <div
          className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-slideUp"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">Student Details</h3>
            <button
              onClick={closeModal}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <FaTimes size={20} />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Full Name
              </label>
              <p className="text-lg font-medium text-gray-900 mt-1">
                {selectedStudent.fullName}
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Student ID
              </label>
              <p className="text-md font-mono text-gray-700 mt-1">
                {selectedStudent.stuID}
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Matric Number
              </label>
              <p className="text-md font-mono mt-1">
                {selectedStudent.matricNo ? (
                  <span className="text-gray-900">
                    {selectedStudent.matricNo.replace(/-/g, "/")}
                  </span>
                ) : (
                  <span className="text-gray-400 italic">Not assigned yet</span>
                )}
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </label>
              <div className="mt-1">
                {selectedStudent.submitted ? (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800">
                    <FaCheckCircle size={14} />
                    <span className="text-sm font-semibold">Submitted</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                    <FaHourglassHalf size={14} />
                    <span className="text-sm font-semibold">Not Submitted</span>
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Course
              </label>
              <p className="text-md text-gray-700 mt-1">
                {selectedStudent.course}
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Study Type
              </label>
              <p className="text-md text-gray-700 mt-1">
                {selectedStudent.type}
              </p>
            </div>
          </div>

          <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4">
            {selectedStudent.submitted && selectedStudent.matricNo ? (
              <a
                href={`/assignments/${selectedStudent.matricNo}/index.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#552c7d] text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
                onClick={closeModal}
              >
                <FaEye size={16} />
                View Assignment
              </a>
            ) : (
              <button
                disabled
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-300 text-gray-500 font-medium rounded-lg cursor-not-allowed"
              >
                <FaHourglassHalf size={16} />
                No Submission Yet
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex flex-col">

      <main className="grow w-full md:w-5/6 lg:w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
        {/* Search and Filter Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 relative">
          <div className="flex-1">
            <div className="relative w-full lg:max-w-xl lg:m-auto">
              <input
                type="text"
                placeholder="Search by name, Student ID, or Matric Number..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                maxLength={20}
                className="w-full px-4 py-3 pl-10 pr-4 rounded-lg lg:rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
              />
              <IoSearchOutline className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            </div>
          </div>
          <div className="flex gap-3 min-w-45 lg:absolute lg:right-0">
            <CustomDropdown
              value={statusFilter}
              onChange={(value) => {
                setStatusFilter(value);
                setCurrentPage(1);
              }}
              options={statusOptions}
              placeholder="Filter by status"
            />
          </div>
        </div>

        {/* Display Type Toggle for Small Screens */}
        <div className="lg:hidden mb-4 flex justify-between items-center">
          <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
            {displayTypeOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => setDisplayType(option.value)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                    displayType === option.value
                      ? "bg-[#552c7d] text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-sm font-medium">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop View - Always Table */}
        <div className="hidden lg:block">
          <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to{" "}
              {Math.min(endIndex, filteredAndSortedStudents.length)} of{" "}
              {filteredAndSortedStudents.length} students
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Show:</label>
              <ItemsPerPageDropdown
                value={itemsPerPage}
                onChange={handleItemsPerPageChange}
                options={itemsPerPageOptions}
              />
            </div>
          </div>
          {renderDesktopListView()}
        </div>

        {/* Mobile/Tablet View - Dynamic Based on Display Type */}
        <div className="lg:hidden">
          <div className="mb-4 flex justify-between items-center gap-3">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to{" "}
              {Math.min(endIndex, filteredAndSortedStudents.length)} of{" "}
              {filteredAndSortedStudents.length}
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Show:</label>
              <ItemsPerPageDropdown
                value={itemsPerPage}
                onChange={handleItemsPerPageChange}
                options={itemsPerPageOptions.filter((opt) => opt.value !== 170)}
              />
            </div>
          </div>

          {displayType === "grid" && renderGridView()}
          {displayType === "list" && renderMinimalListView()}
          {displayType === "card" && renderCardView()}
        </div>

        {/* Empty State */}
        {filteredAndSortedStudents.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <p className="text-gray-500 text-lg">
              No students found matching your search
            </p>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-2 flex-wrap justify-center">
              <button
                onClick={() => goToPage(1)}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                « First
              </button>
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                ‹ Previous
              </button>

              <div className="hidden sm:flex gap-2">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => goToPage(pageNum)}
                      className={`px-3 py-2 rounded-lg border transition-colors text-sm ${
                        currentPage === pageNum
                          ? "bg-[#552c7d] text-white border-[#552c7d]"
                          : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                Next ›
              </button>
              <button
                onClick={() => goToPage(totalPages)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                Last »
              </button>
            </div>
          </div>
        )}
      </main>


      {/* Modal */}
      {isModalOpen && <StudentModal />}
    </div>
  );
}

export default Assignments;