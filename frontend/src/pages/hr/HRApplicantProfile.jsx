// frontend/src/pages/hr/HRApplicantProfile.jsx

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

import { Link, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";

import { Button } from "../../components/ui/button";
import HRNavbar from "../../components/hr/HRNavbar";
import useAuthStore from "../../store/authStore";

const HRApplicantProfile = () => {
  const { id } = useParams();
  const token = useAuthStore((state) => state.token);

  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [interviewDate, setInterviewDate] = useState("");

  useEffect(() => {
    const fetchApplicant = async () => {
      if (!token || !id) {
        setLoading(false);
        setError("Missing authentication token or applicant ID.");
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/hr/dashboard/applicant/${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(
            errorData.message || "Failed to fetch applicant data.",
          );
        }

        const data = await response.json();
        console.log(data);
        setApplicant(data.applicant);
        setStatus(data.applicant.applicationStatus || "Pending");
        setNotes(data.applicant.notes);
        if (!data.applicant.interviewDate) {
          setInterviewDate("");
        } else {
          const date = new Date(data.applicant.interviewDate);
          const UTC8_OFFSET = 8 * 60 * 60 * 1000;
          const localDate = new Date(date.getTime() + UTC8_OFFSET);
          const formatted = localDate.toISOString().slice(0, 16);
          setInterviewDate(formatted);
        }
      } catch (err) {
        console.error("Error fetching applicant:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicant();
  }, [id, token]);

  const updateStatus = async (newStatus) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/hr/dashboard/applicant/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            applicationStatus: newStatus,
            interviewDate,
            notes,
          }),
        },
      );

      const data = await response.json();
      setStatus(data.status);
    } catch (error) {
      console.error("Status update failed", error);
    }
  };

  if (loading) {
    return <div className="p-8">Loading applicant profile...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-600">Error: {error}</div>;
  }

  if (!applicant) {
    return <div className="p-8 text-gray-500">Applicant not found.</div>;
  }

  return (
    <>
      <HRNavbar />

      <div className="p-6 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">
              {applicant.name}
            </CardTitle>
            <CardDescription>Applicant Profile Information</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Personal Info */}

            <div>
              <h3 className="font-semibold text-gray-700">
                Personal Information
              </h3>

              <p>
                <b>Email:</b> {applicant.email}
              </p>
              <p>
                <b>Phone:</b> {applicant.phone || "N/A"}
              </p>
              <p>
                <b>Address:</b> {applicant.address || "N/A"}
              </p>
            </div>

            {/* Job Info */}

            <div>
              <h3 className="font-semibold text-gray-700">
                Application Details
              </h3>

              <p>
                <b>Position Applied:</b> {applicant.positionApplied}
              </p>

              <p>
                <b>Applied On:</b>{" "}
                {new Date(applicant.appliedOn).toLocaleDateString()}
              </p>

              <p>
                <b>Status:</b> {status}
              </p>
            </div>

            {/* Education */}

            <div>
              <h3 className="font-semibold text-gray-700">Education</h3>

              <p>{applicant.education || "No education data."}</p>
            </div>

            {/* Skills */}

            <div>
              <h3 className="font-semibold text-gray-700">Skills</h3>

              <p>{applicant.skills || "No skills listed."}</p>
            </div>

            {/* Resume */}

            <div>
              <h3 className="font-semibold text-gray-700">Resume</h3>

              {applicant.resumeUrl ? (
                <a href={applicant.resumeUrl} target="_blank">
                  <Button variant="outline">View Resume</Button>
                </a>
              ) : (
                <p>No resume uploaded.</p>
              )}
            </div>

            {/* Status Update */}

            <div>
              <h3 className="font-semibold text-gray-700">
                Update Application Status
              </h3>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="border p-2 rounded w-full"
              >
                <option value="pending">Pending</option>
                <option value="screening">Screening</option>
                <option value="interview">Interview</option>
                <option value="hired">Hired</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {/* Interview Scheduling */}

            {!["hired", "rejected"].includes(status) && (
              <div>
                <h3 className="font-semibold text-gray-700">
                  Schedule Interview
                </h3>

                <input
                  type="datetime-local"
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="border p-2 rounded w-full"
                />
              </div>
            )}

            {/* HR Notes */}

            <div>
              <h3 className="font-semibold text-gray-700">
                HR Notes / Evaluation
              </h3>

              <textarea
                className="border w-full p-2 rounded"
                rows="4"
                placeholder="Write HR notes here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </CardContent>

          <CardFooter className="flex justify-between">
            <Link to="/hr/applicants">
              <Button variant="outline">Back</Button>
            </Link>

            <div className="space-x-2">
              <Button className="mt-2" onClick={() => updateStatus(status)}>
                Save
              </Button>

              <Button
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => updateStatus("Hired")}
              >
                Approve
              </Button>

              <Button
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => updateStatus("Rejected")}
              >
                Reject
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </>
  );
};

export default HRApplicantProfile;
