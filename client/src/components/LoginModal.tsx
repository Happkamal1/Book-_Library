import { useRef } from "react";
import { NavLink } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { LoginFormData } from "../types";

const LoginModal = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormData>();

  const close = () => {
    dialogRef.current?.close();
    reset();
  };

  const onSubmit = (data: LoginFormData) => {
    console.log("Login:", data);
    close();
  };

  return (
    <dialog ref={dialogRef} id="login_modal" className="modal">
      <div className="modal-box max-w-md">
        <button
          type="button"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={close}
        >
          ✕
        </button>
        <h3 className="font-bold text-2xl text-center mb-6">Login</h3>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="label" htmlFor="login-email">
              <span className="label-text">Email</span>
            </label>
            <input
              id="login-email"
              type="email"
              className="input input-bordered w-full"
              placeholder="you@example.com"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-error text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="login-password">
              <span className="label-text">Password</span>
            </label>
            <input
              id="login-password"
              type="password"
              className="input input-bordered w-full"
              placeholder="Enter password"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-error text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          <button type="submit" className="btn btn-primary w-full">
            Login
          </button>
        </form>
        <p className="text-center text-sm mt-4 opacity-70">
          No account?{" "}
          <NavLink to="/signup" className="link link-primary" onClick={close}>
            Sign up
          </NavLink>
        </p>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={close}>
          close
        </button>
      </form>
    </dialog>
  );
};

export default LoginModal;
