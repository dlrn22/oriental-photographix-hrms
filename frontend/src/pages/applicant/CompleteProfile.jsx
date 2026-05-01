// frontend/src/pages/applicant/CompleteProfile.jsx

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import useApplicantStore from "../../store/applicantStore";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ChevronLeft } from "lucide-react";

const CompleteProfile = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { completeProfile } = useApplicantStore();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: "",
    contactNumber: "",
    birthdate: "",
    gender: "",
    role: "applicant",
    positionApplied: "",
    branch: "",
    skills: "",
    interviewType: "",
    education: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    if (e.target.name === "contactNumber") {
      const value = e.target.value.replace(/\D/g, "");
      setFormData({ ...formData, contactNumber: value });
      return;
    }
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    for (const [key, value] of Object.entries(formData)) {
      if (!value || value.trim() === "") {
        newErrors[key] = "This field is required";
      }
    }

    if (formData.contactNumber && formData.contactNumber.length !== 10) {
      newErrors.contactNumber = "Contact number must be 10 digits.";
    } else if (
      formData.contactNumber &&
      !formData.contactNumber.startsWith("9")
    ) {
      newErrors.contactNumber = "Contact number must start with 9.";
    }

    if (formData.birthdate) {
      const today = new Date();
      const birthDate = new Date(formData.birthdate);

      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }

      if (age < 18) {
        newErrors.birthdate = "You must be at least 18 years old.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    if (!validate()) return;

    console.log("User in CompleteProfile:", user);

    const payload = {
      firebaseUID: user?.firebaseUID,
      ...formData,
    };

    console.log("Submitting profile with payload:", payload);

    const { success, message, data } = await completeProfile(payload);

    if (success) {
      console.log("Profile saved:", message, data);
      // This line redirects to the ApplicantProfile component
      navigate("/application-success");
    } else {
      console.error("Profile submission failed:", message);
    }
  };

  const inputClass = (field) => (errors[field] ? "border-red-500" : "");

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <div className="flex flex-row gap-4 items-center mb-6">
        <ChevronLeft
          size={32}
          onClick={() => navigate(-1)}
          className="cursor-pointer hover:bg-gray-100 rounded-full p-1 transition"
        />
        <h2 className="text-2xl font-bold">Complete Your Profile</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label>Name</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full"
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full"
            />
          </div>
        </div>

        {/* Row 2: Address */}
        <div>
          <Label>Address</Label>
          <Input
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            className="w-full"
          />
        </div>

        {/* Row 3: Contact Number, Birthdate, Gender */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <Label>Contact Number</Label>
            <div className="flex items-center border rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-ring">
              <span className="px-3 py-2 bg-gray-100 text-gray-500 text-sm border-r">
                +63
              </span>
              <Input
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                required
                className={`border-0 focus-visible:ring-0 focus-visible:ring-offset-0 ${errors.contactNumber ? "border border-red-500" : ""}`}
                placeholder="9XXXXXXXXX"
                maxLength={10}
              />
            </div>
            {errors.contactNumber && (
              <p className="text-red-500 text-sm mt-1">
                {errors.contactNumber}
              </p>
            )}
          </div>
          <div>
            <Label>Birthdate</Label>
            <Input
              type="date"
              name="birthdate"
              value={formData.birthdate}
              onChange={handleChange}
              required
              className={`w-full ${inputClass("birthdate")}`}
            />
            {errors.birthdate && (
              <p className="text-red-500 text-sm mt-1">{errors.birthdate}</p>
            )}
          </div>
          <div>
            <Label>Gender</Label>
            <Select
              onValueChange={(value) =>
                setFormData({ ...formData, gender: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Row 4a: Highest Educational Attainment & Role Applying For */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label>Highest Educational Attainment</Label>
            <Select
              onValueChange={(value) =>
                setFormData({ ...formData, education: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select education level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="High School Graduate">
                  High School Graduate
                </SelectItem>
                <SelectItem value="College Undergraduate">
                  College Undergraduate
                </SelectItem>
                <SelectItem value="College Graduate">
                  College Graduate
                </SelectItem>
                <SelectItem value="Master's Degree">Master's Degree</SelectItem>
                <SelectItem value="Doctorate">Doctorate</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Role Applying For</Label>
            <Select
              onValueChange={(value) =>
                setFormData({ ...formData, positionApplied: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Photographer">Photographer</SelectItem>
                <SelectItem value="Photo Editor">Photo Editor</SelectItem>
                <SelectItem value="Customer Service">
                  Customer Service
                </SelectItem>
                <SelectItem value="Studio Assistant" disabled>
                  Studio Assistant (Unavailable)
                </SelectItem>
                <SelectItem value="Marketing Specialist" disabled>
                  Marketing Specialist (Unavailable)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Row 4b: Preferred Interview Type & Branch */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label>Preferred Interview Type</Label>
            <Select
              onValueChange={(value) =>
                setFormData({ ...formData, interviewType: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select interview type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Face-to-face">Face-to-face</SelectItem>
                <SelectItem value="Online">Online</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Preferred Branch</Label>
            <Select
              onValueChange={(value) =>
                setFormData({ ...formData, branch: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Main Branch">Main Branch</SelectItem>
                <SelectItem value="Branch 1">Branch 1</SelectItem>
                <SelectItem value="Branch 2">Branch 2</SelectItem>
                <SelectItem value="Branch 3">Branch 3</SelectItem>
                <SelectItem value="Branch 4">Branch 4</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Row 5: Skills */}
        <div>
          <Label>Skills</Label>
          <Textarea
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="List your relevant skills, e.g. Photography, Editing, Communication..."
            required
            className="w-full"
          />
        </div>

        <Button type="submit" className="w-full">
          Submit Application
        </Button>
      </form>
    </div>
  );
};

export default CompleteProfile;
