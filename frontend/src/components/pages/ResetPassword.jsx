import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [passwords, setPasswords] = useState({
    newPassword: "",
    confirmNewPassword: "",
    // You might also need a 'token' or 'verificationCode' state 
    // if you have an intermediate verification step.
  });

  const handleChange = (e) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();

    if (passwords.newPassword !== passwords.confirmNewPassword) {
      alert("New password and confirm password do not match.");
      return;
    }
    
    try {
      const resetData = {
        password: passwords.newPassword,
        // NOTE: You MUST include the token/identifier required by your backend
        // For example: token: new URLSearchParams(window.location.search).get('token'),
      };

      const res = await fetch("http://localhost:5000/api/users/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resetData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Your password has been successfully reset! You can now log in.");
        navigate("/login");
      } else {
        alert(data.message || "Failed to reset password. The link may be expired.");
      }

    } catch (error) {
      console.error("Password reset error:", error);
      alert("Something went wrong during the reset process. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <h1 className="text-4xl font-extrabold mb-2">Reset password</h1>
      <p className="text-gray-500 mb-10">Enter your details below</p>

      <form
        onSubmit={handlePasswordReset}
        className="flex flex-col gap-3 w-80 text-left"
      >
        <input
          type="password"
          name="newPassword"
          placeholder="New password"
          className="border-b border-gray-300 p-2 focus:outline-none focus:border-red-500"
          value={passwords.newPassword}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmNewPassword"
          placeholder="Confirm New Password"
          className="border-b border-gray-300 p-2 focus:outline-none focus:border-red-500"
          value={passwords.confirmNewPassword}
          onChange={handleChange}
          required
        />
        
        {/* Placeholder for spacing to match UI */}
        <div className="h-6"></div> 

        <button
          type="button" // Change to type="button" since this is a navigation action
          onClick={() => navigate("/login")}
          // Using a color close to the image's button
          className="bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition duration-300 shadow-md"
          style={{ backgroundColor: '#D75F57' }} // Custom color to match the UI
        >
          Back to login
        </button>
      </form>
    </div>
  );
}