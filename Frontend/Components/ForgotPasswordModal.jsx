import { useState } from "react";
import { checkEmail, forgotPassword } from "../Server/Axios/api";

const ForgotPasswordModal = ({ open, onClose }) => {
  const [step, setStep] = useState(1); // 1 = email, 2 = new passwords
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);

  if (!open) return null;

  const handleCheckEmail = async () => {
    setError(null);
    if (!email) {
      setError("Please enter an email");
      return;
    }
    setLoading(true);
    try {
      const res = await checkEmail(email);
      if (res.success) {
        setStep(2);
      } else {
        setError(res.message || "Email not found");
      }
    } catch (e) {
      setError("Request failed");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setError(null);
    if (!newPassword || !confirmPassword) {
      setError("Please fill both password fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const payload = { email, newPassword, confirmPassword };
      const res = await forgotPassword(payload);
      if (res.success) {
        alert("Password updated successfully");
        onClose();
      } else {
        setError(res.message || "Failed to update password");
      }
    } catch (e) {
      console.error(e);
      setError("Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Forgot Password</h3>
          <button onClick={onClose} className="text-gray-600">
            Close
          </button>
        </div>

        {step === 1 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              className="mt-2 w-full rounded border px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            {error && <p className="text-red-500 mt-2">{error}</p>}
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={handleCheckEmail}
                disabled={loading}
                className="px-4 py-2 rounded bg-blue-600 text-white"
              >
                {loading ? "Checking..." : "Next"}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              New Password
            </label>
            <input
              type="password"
              className="mt-2 w-full rounded border px-3 py-2"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
            />

            <label className="block text-sm font-medium text-gray-700 mt-3">
              Confirm Password
            </label>
            <input
              type="password"
              className="mt-2 w-full rounded border px-3 py-2"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
            />
            {error && <p className="text-red-500 mt-2">{error}</p>}
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded bg-gray-200"
              >
                Back
              </button>
              <button
                onClick={handleReset}
                disabled={loading}
                className="px-4 py-2 rounded bg-green-600 text-white"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
