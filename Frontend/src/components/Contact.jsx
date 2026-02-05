import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Contact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log("Contact Form Data:", formData);

    setSuccess(true);

    setTimeout(() => {
      navigate(-1); // previous page
    }, 2000);
  };

  return (
    <>
      <Navbar />

      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md border rounded-lg p-6 shadow-md">

          <h3 className="font-bold text-xl mb-4 text-center">
            Contact Us
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>

            <div>
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>

            <div>
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-3 py-2 border rounded-md resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-700"
            >
              Send Message
            </button>

            {success && (
              <p className="text-green-600 text-center mt-2">
                ✅ Message sent successfully! Going back...
              </p>
            )}

          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;
