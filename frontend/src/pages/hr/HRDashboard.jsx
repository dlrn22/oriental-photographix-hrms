// frontend/src/pages/hr/HRDashboard.jsx

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

import { Badge } from "../../components/ui/badge";
import HRNavbar from "../../components/hr/HRNavbar";
import { Link } from "react-router-dom";
import useAuthStore from "../../store/authStore";

// Import shadcn/ui components from your folder structure

const HRDashboard = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const handleSort = (key) => {
    setSortConfig((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" },
    );
    setCurrentPage(1);
  };

  const getSortedApplicants = () => {
    if (!sortConfig.key) return applicants;
    return [...applicants].sort((a, b) => {
      let aVal =
        sortConfig.key === "appliedOn"
          ? new Date(a.appliedOn)
          : (a[sortConfig.key] || "").toLowerCase();
      let bVal =
        sortConfig.key === "appliedOn"
          ? new Date(b.appliedOn)
          : (b[sortConfig.key] || "").toLowerCase();
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  };

  const getPaginatedApplicants = () => {
    const sorted = getSortedApplicants();
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return sorted.slice(start, start + ITEMS_PER_PAGE);
  };

  const totalPages = Math.ceil(applicants.length / ITEMS_PER_PAGE);

  const SortIcon = ({ colKey }) => {
    if (sortConfig.key !== colKey)
      return <span className="ml-1 text-blue-700 opacity-40">↕</span>;
    return (
      <span className="ml-1 text-blue-900">
        {sortConfig.direction === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  const token = useAuthStore((state) => state.token); // Get the token from Zustand

  useEffect(() => {
    const fetchApplicants = async () => {
      if (!token) {
        setLoading(false);
        setError("No token found. Please log in.");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/hr/dashboard/applicants/new",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`, // Send the token in the Authorization header
            },
          },
        );

        if (!response.ok) {
          // Attempt to parse error message from backend if available
          const errorData = await response.json();
          throw new Error(
            errorData.message || "Failed to fetch dashboard data.",
          );
        }

        const data = await response.json();
        setApplicants(data.applicants);
      } catch (err) {
        console.error("Error fetching applicants:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [token]); // Re-fetch if token changes (e.g., on refresh or re-login)

  if (loading) return <div className="p-4 md:p-8">Loading HR Dashboard...</div>;
  if (error)
    return <div className="p-4 md:p-8 text-red-600">Error: {error}</div>;

  return (
    <>
      <HRNavbar />
      <div className="p-4 md:p-8">
        {/* Change 1: Add a flex container to group the cards */}
        <div className="flex flex-col md:flex-row md:space-x-4 mb-4">
          <Card className="flex-1 mb-4 md:mb-0">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">
                Applicant Overview
              </CardTitle>
              <CardDescription className="text-lg">
                Here's a quick overview of Applications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold">
                    {applicants.length}
                  </span>
                  <Badge variant="info" className="text-lg">
                    New Applicants
                  </Badge>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold">
                    {applicants.length}
                  </span>
                  <Badge variant="info" className="text-lg">
                    Initial Interviews
                  </Badge>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold">
                    {applicants.length}
                  </span>
                  <Badge variant="info" className="text-lg">
                    Final Interviews
                  </Badge>
                </div>
                {/* Add more stats here if needed */}
              </div>
            </CardContent>
          </Card>
          <Card className="flex-1">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">
                Leave Request Overview
              </CardTitle>
              <CardDescription className="text-lg">
                Here's a quick overview of Leave Requests.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold">3</span>
                  <Badge variant="info" className="text-lg">
                    For Approval
                  </Badge>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold">3</span>
                  <Badge variant="info" className="text-lg">
                    On Leave
                  </Badge>
                </div>
                {/* Add more stats here if needed */}
              </div>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Applicants</CardTitle>
            <CardDescription>
              Overview of new applicants for review.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {applicants.length === 0 ? (
              <p className="text-center text-gray-500">
                No new applicants found.
              </p>
            ) : (
              <>
                <Table>
                  <TableCaption>
                    A list of new applicants with pending status.
                  </TableCaption>
                  <TableHeader className="bg-blue-300 hover:bg-blue-300">
                    <TableRow>
                      <TableHead
                        className="text-blue-900 cursor-pointer select-none"
                        onClick={() => handleSort("name")}
                      >
                        Name <SortIcon colKey="name" />
                      </TableHead>
                      <TableHead
                        className="text-blue-900 cursor-pointer select-none"
                        onClick={() => handleSort("positionApplied")}
                      >
                        Position <SortIcon colKey="positionApplied" />
                      </TableHead>
                      <TableHead className="text-blue-900">Email</TableHead>
                      <TableHead
                        className="text-right text-blue-900 cursor-pointer select-none"
                        onClick={() => handleSort("appliedOn")}
                      >
                        Applied On <SortIcon colKey="appliedOn" />
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getPaginatedApplicants().map((applicant, index) => (
                      <TableRow
                        key={applicant.id}
                        className={
                          index % 2 === 0
                            ? "bg-white hover:bg-gray-200 "
                            : "bg-blue-100 hover:bg-blue-200 "
                        }
                      >
                        <TableCell className="font-medium">
                          <Link
                            to={`/hr/applicant/${applicant.id}`}
                            className="text-blue-600 hover:underline cursor-pointer"
                          >
                            {applicant.name}
                          </Link>
                        </TableCell>
                        <TableCell>{applicant.positionApplied}</TableCell>
                        <TableCell>{applicant.email}</TableCell>
                        <TableCell className="text-right">
                          {new Date(applicant.appliedOn).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-4 px-2">
                    <span className="text-sm text-gray-500">
                      Page {currentPage} of {totalPages}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1}
                        className="px-2 py-1 text-sm rounded border disabled:opacity-40 hover:bg-blue-100"
                      >
                        «
                      </button>
                      <button
                        onClick={() => setCurrentPage((p) => p - 1)}
                        disabled={currentPage === 1}
                        className="px-3 py-1 text-sm rounded border disabled:opacity-40 hover:bg-blue-100"
                      >
                        ‹
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-1 text-sm rounded border ${
                              currentPage === page
                                ? "bg-blue-600 text-white border-blue-600"
                                : "hover:bg-blue-100"
                            }`}
                          >
                            {page}
                          </button>
                        ),
                      )}
                      <button
                        onClick={() => setCurrentPage((p) => p + 1)}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 text-sm rounded border disabled:opacity-40 hover:bg-blue-100"
                      >
                        ›
                      </button>
                      <button
                        onClick={() => setCurrentPage(totalPages)}
                        disabled={currentPage === totalPages}
                        className="px-2 py-1 text-sm rounded border disabled:opacity-40 hover:bg-blue-100"
                      >
                        »
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default HRDashboard;
