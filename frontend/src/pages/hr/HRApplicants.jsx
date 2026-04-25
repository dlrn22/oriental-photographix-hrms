import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Link, useParams } from "react-router-dom";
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
import useAuthStore from "../../store/authStore";

const HRApplicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const params = useParams();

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
              <Table>
                <TableCaption>
                  A list of new applicants with pending status.
                </TableCaption>
                <TableHeader className="bg-blue-300 hover:bg-blue-300">
                  <TableRow>
                    <TableHead className="text-blue-900">Name</TableHead>
                    <TableHead className="text-blue-900">Position</TableHead>
                    <TableHead className="text-blue-900">Email</TableHead>
                    <TableHead className="text-blue-900">Status</TableHead>
                    <TableHead className="text-right text-blue-900">
                      Applied On
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applicants.map((applicant, index) => (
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
                          {console.log(applicant.name, applicant.id)}
                        </Link>
                      </TableCell>
                      <TableCell>{applicant.positionApplied}</TableCell>
                      <TableCell>{applicant.email}</TableCell>
                      <TableCell>{applicant.status}</TableCell>
                      <TableCell className="text-right">
                        {new Date(applicant.appliedOn).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default HRApplicants;
