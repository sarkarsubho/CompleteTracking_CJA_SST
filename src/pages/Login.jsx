import React, { useState } from "react";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setMessage("");
  };

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    }

    if (!isLogin) {
      if (!form.name.trim()) {
        newErrors.name = "Name is required";
      }

      if (!form.confirmPassword) {
        newErrors.confirmPassword = "Confirm your password";
      } else if (form.password !== form.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validate()) return;

    setLoading(true);

    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";

      const payload = isLogin
        ? {
            email: form.email.trim(),
            password: form.password,
          }
        : {
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setMessage(data.message || "Success!");

      if (!isLogin) {
        setForm({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
      }

      // Handle successful login / redirect here.
    } catch (error) {
      setMessage(error.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setMessage("");
    setShowPassword(false);

    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const inputClass = (field) =>
    `w-full  border px-3 pt-1 text-sm outline-none transition
    focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 border-x-0 border-t-0 border-b-2 
    ${errors[field] ? "border-red-500" : "border-gray-300"}`;

  return (
    <div className="dark:bg-slate-950 dark:text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex items-center justify-center bg-slate-100 px-4 py-6 dark:text-slate-600 ">
      <div className="w-full max-w-md rounded-2xl bg-white p-1 sm:p-6 shadow-xl">
        {/* Header */}
        <div className="mb-8 text-center">
          {/* <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-bold text-white">
            A
          </div> */}

          <h1 className="text-2xl font-bold text-gray-900">
            {isLogin ? "Welcome back!" : "Create an account"}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            {isLogin
              ? "Login to continue to your account"
              : "Join us and get started today"}
          </p>
        </div>

        {/* Message */}
        {message && (
          <div
            role="status"
            className="mb-5 rounded-lg bg-indigo-50 p-3 text-sm text-indigo-700 text-center"
          >
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Name */}
          {!isLogin && (
            <div className="mb-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                className={inputClass("name")}
              />

              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>
          )}

          {/* Email */}
          <div className="mb-2">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder=" name@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              className={inputClass("email")}
            />

            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-2">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete={isLogin ? "current-password" : "new-password"}
                className={`${inputClass("password")} pr-16`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-indigo-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          {!isLogin && (
            <div className="mb-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                className={inputClass("confirmPassword")}
              />

              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {/* Forgot Password */}
          {isLogin && (
            <div className="mb-6 text-right">
              <a
                href="/forgot-password"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                Forgot password?
              </a>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-7 text-center text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <button
            type="button"
            onClick={switchMode}
            className="ml-1 font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
