// backend/controllers/hr.controller.js

import Applicant from "../models/applicant.model.js";
import Employee from "../models/employee.model.js";
import User from "../models/user.model.js";

export const getNewApplicants = async (req, res) => {
  try {
    // Ensure the request is coming from an HR user (though requireAuth should handle primary check)
    if (req.user.role !== "hr") {
      return res
        .status(403)
        .json({ message: "Forbidden: You do not have HR privileges." });
    }

    // Find applicants with a 'pending' status
    // and populate the 'userId' field from the User model to get their name and email
    const newApplicants = await Applicant.find()
      .populate("userId", "name email") // This populates the 'userId' field with the User's name and email
      .lean(); // .lean() makes the result a plain JavaScript object, which is faster

    // Format the output to be cleaner for the frontend
    const formattedApplicants = newApplicants.map((applicant) => ({
      id: applicant._id,
      name: applicant.userId.name, // Use the populated name
      email: applicant.userId.email, // Use the populated email
      status: applicant.applicationStatus,
      positionApplied: applicant.positionApplied,
      appliedOn: applicant.createdAt, // Mongoose adds a 'createdAt' timestamp
    }));

    res.status(200).json({ applicants: formattedApplicants });
  } catch (error) {
    console.error(
      "Backend HR Controller: Error fetching new applicants:",
      error,
    );
    res.status(500).json({ message: "Server error" });
  }
};

export const getApplicantById = async (req, res) => {
  try {
    // Ensure the request is coming from an HR user (though requireAuth should
    //
    console.log(
      `Backend HR Controller: Fetching applicant with ID ${req.params.id}`,
    );
    const applicant = await Applicant.findOne({ _id: req.params.id });
    res.status(200).json({ applicant });
  } catch (error) {
    console.error(
      "Backend HR Controller: Error fetching applicant by ID:",
      error,
    );
    res.status(500).json({ message: "Server error" });
  }
};

export const updateApplicantById = async (req, res) => {
  try {
    // Ensure the request is coming from an HR user (though requireAuth should
    //
    console.log(
      `Backend HR Controller: Updating applicant with ID ${req.params.id}`,
    );
    const newApplicants = await Applicant.updateOne(
      { _id: req.params.id },
      { $set: { ...req.body } },
    );
    res.status(200).json({ applicant: req.params.id });
  } catch (error) {
    console.error(
      "Backend HR Controller: Error fetching applicant by ID:",
      error,
    );
    res.status(500).json({ message: "Server error" });
  }
};

export const getEmployees = async (req, res) => {
  try {
    if (req.user.role !== "hr") {
      return res
        .status(403)
        .json({ message: "Forbidden: You do not have HR privileges." });
    }

    const employees = await Employee.find()
      .populate("userId", "name email") // populate the userId with name/email
      .lean();

    const formattedEmployees = employees.map((employee) => ({
      id: employee._id,
      name: employee.userId.name,
      email: employee.userId.email,
      branch: employee.branch,
      department: employee.department,
      position: employee.position,
      hireDate: employee.hireDate,
    }));

    res.status(200).json({ employees: formattedEmployees });
  } catch (error) {
    console.error("Backend HR Controller: Error fetching employees:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    if (req.user.role !== "hr") {
      return res
        .status(403)
        .json({ message: "Forbidden: You do not have HR privileges." });
    }

    const employee = await Employee.findById(req.params.id)
      .populate("userId", "name email")
      .lean();

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const formattedEmployee = {
      id: employee._id,
      name: employee.userId.name,
      email: employee.userId.email,
      branch: employee.branch,
      department: employee.department,
      position: employee.position,
      hireDate: employee.hireDate,
    };

    res.status(200).json({ employee: formattedEmployee });
  } catch (error) {
    console.error(
      "Backend HR Controller: Error fetching employee by ID:",
      error,
    );
    res.status(500).json({ message: "Server error" });
  }
};
