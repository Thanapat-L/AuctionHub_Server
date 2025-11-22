import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgetPassword() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState(""); // State for Email or Phone Number

  const handleChange = (e) => {
    setIdentifier(e.target.value);
  };

  const handleNext = async (e) => {
    e.preventDefault();
    
    // The data you send to the server
    const requestBody = {
      email: identifier, // Backend expects 'email' field
    };
    
    try {
      const res = await fetch("http://localhost:8080/api/users/password/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const data = await res.json();

      if (res.ok) {
        // Success: Navigate directly to reset password page
        alert("User found! You can now reset your password.");
        // Navigate to reset password page
        navigate("/resetpassword"); 
      } else {
        // Error response from the server (e.g., user not found)
        alert(data.detail || "Could not find a user with that email.");
      }

    } catch (error) {
      // Network or general fetch error
      console.error("Forget Password error:", error);
      alert("Something went wrong. Please check that the backend server is running on port 8080.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <h1 className="text-4xl font-extrabold mb-2">Forget password</h1>
      <p className="text-gray-500 mb-10">Enter your details below</p>
      
      <form
        onSubmit={handleNext}
        className="flex flex-col gap-3 w-80 text-left"
      >
        <input
          type="text"
          name="identifier"
          placeholder="Email or Phone Number"
          className="border-b border-gray-300 p-2 focus:outline-none focus:border-red-500"
          value={identifier}
          onChange={handleChange}
          required
        />
        
        {/* Placeholder for spacing */}
        <div className="h-4"></div> 

        <button
          type="submit"
          className="bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition duration-300 shadow-md"
        >
          Next
        </button>
      </form>

    </div>
  );
}