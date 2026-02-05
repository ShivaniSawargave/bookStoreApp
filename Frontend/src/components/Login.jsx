import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    // show success
    setSuccess(true);

    // close modal + redirect
    setTimeout(() => {
      document.getElementById("my_modal_3")?.close();
      navigate("/");
    }, 1000);
  };

  return (
    <dialog id="my_modal_3" className="modal">
      <div className="modal-box dark:bg-slate-900 dark:text-white">

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* close button */}
          <button
            type="button"
            onClick={() => document.getElementById("my_modal_3").close()}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>

          <h3 className="font-bold text-lg">Login</h3>

          {/* email */}
          <div className="mt-4 space-y-2">
            <span>Email</span>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-80 px-3 border rounded-md outline-none"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">Email is required</p>
            )}
          </div>

          {/* password */}
          <div className="mt-4 space-y-2">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter Your Password"
              className="w-80 px-3 border rounded-md outline-none"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">Password is required</p>
            )}
          </div>

          {/* buttons */}
          <div className="flex justify-between items-center mt-4">
            <button
              type="submit"
              className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-300"
            >
              Login
            </button>

            <p>
              Not registered?
              <Link to="/signup" className="underline text-blue-500 ml-1">
                Signup
              </Link>
            </p>
          </div>

          {/* success message */}
          {success && (
            <p className="text-green-500 text-center mt-3">
              ✅ Login successful! Redirecting...
            </p>
          )}

        </form>
      </div>
    </dialog>
  );
}

export default Login;
