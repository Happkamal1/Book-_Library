import { NavLink } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SignupFormData } from "../types";

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>();

  const onSubmit = (data: SignupFormData) => {
    console.log("Signup:", data);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-base-200 dark:bg-slate-800 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="label" htmlFor="name">
              <span className="label-text">Full Name</span>
            </label>
            <input
              id="name"
              type="text"
              className="input input-bordered w-full"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-error text-sm mt-1">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="email">
              <span className="label-text">Email</span>
            </label>
            <input
              id="email"
              type="email"
              className="input input-bordered w-full"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-error text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="phone">
              <span className="label-text">Phone</span>
            </label>
            <input
              id="phone"
              type="tel"
              className="input input-bordered w-full"
              {...register("phone", { required: "Phone is required" })}
            />
            {errors.phone && (
              <p className="text-error text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="password">
              <span className="label-text">Password</span>
            </label>
            <input
              id="password"
              type="password"
              className="input input-bordered w-full"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Min 6 characters" },
              })}
            />
            {errors.password && (
              <p className="text-error text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          <button type="submit" className="btn btn-primary w-full">
            Sign Up
          </button>
        </form>
        <p className="text-center text-sm mt-4 opacity-70">
          Have an account?{" "}
          <NavLink to="/login" className="link link-primary">
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Signup;
