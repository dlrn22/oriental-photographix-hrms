// frontend/src/pages/ApplicationSuccess.jsx

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { CheckCircle, Clock, Mail, ArrowLeft } from "lucide-react";

const ApplicationSuccess = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div
        className={`max-w-lg w-full bg-white rounded-2xl shadow-lg p-10 text-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 rounded-full p-4">
            <CheckCircle size={48} className="text-green-600" />
          </div>
        </div>

        {/* Thank you message */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Application Submitted!
        </h1>
        <p className="text-gray-500 mb-8">
          Thank you for applying. We've received your application and will
          review it shortly.
        </p>

        {/* Next steps */}
        <div className="bg-gray-50 rounded-xl p-6 text-left space-y-4 mb-8">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            What happens next?
          </h2>
          <div className="flex gap-3 items-start">
            <Mail size={18} className="text-gray-400 mt-0.5 shrink-0" />
            <p className="text-sm text-gray-600">
              Our HR team will review your application and reach out via email
              if you're shortlisted.
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <Clock size={18} className="text-gray-400 mt-0.5 shrink-0" />
            <p className="text-sm text-gray-600">
              Review usually takes 3–5 business days. Please wait for our
              response before following up.
            </p>
          </div>
        </div>

        {/* Back to home */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center justify-center gap-2 w-full py-3 px-6 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition"
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ApplicationSuccess;
