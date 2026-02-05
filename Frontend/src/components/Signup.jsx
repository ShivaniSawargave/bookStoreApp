import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "./Login";

function Signup() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    console.log("Signup Data:", data);

    setSuccess(true);
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Signup</h3>
          <button onClick={() => navigate(-1)}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mt-4 space-y-2">
            <span>Name</span><br />
            <input
              name="name"
              type="text"
              placeholder="Enter Your Full Name"
              className="w-80 px-3 border rounded-md outline-none"
              required
            />
          </div>

          <div className="mt-4 space-y-2">
            <span>Email</span><br />
            <input
              name="email"
              type="email"
              placeholder="Enter Your Email"
              className="w-80 px-3 border rounded-md outline-none"
              required
            />
          </div>

          <div className="mt-4 space-y-2">
            <span>Password</span><br />
            <input
              name="password"
              type="password"
              placeholder="Enter Your Password"
              className="w-80 px-3 border rounded-md outline-none"
              required
            />
          </div>

          <div className="flex justify-around mt-4">
            <button
              type="submit"
              className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-700"
            >
              Signup
            </button>

            <p>
              Have Account?{" "}
              <button
                type="button"
                className="underline text-blue-500 cursor-pointer"
                onClick={() =>
                  document.getElementById("my_modal_3").showModal()
                }
              >
                Login
              </button>
              <Login />
            </p>
          </div>

          {/* success message */}
          {success && (
            <p className="text-green-500 text-center mt-3">
              ✅ Signup successful! Redirecting...
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Signup;
