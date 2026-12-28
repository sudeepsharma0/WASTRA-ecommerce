import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { Navbar, InputField, SocialLogin } from "../../components/auth/AuthUI";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      nextErrors.email = "Enter a valid email address";
    if (!form.password) nextErrors.password = "Password is required";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      // TODO: call your login API here
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f6f1] font-['Inter']">
      <Navbar />

      <main className="px-4 py-8 sm:py-12">
        <section className="mx-auto w-full max-w-140 bg-[#e5d9cc] px-5 pb-10 pt-6 sm:px-14">
          <h1 className="text-center font-['Playfair_Display'] text-3xl font-bold text-black sm:text-4xl">
            Welcome Back
          </h1>
          <p className="mt-2 text-center text-sm text-[#8b5a2b]">
            Login to your account to continue shopping
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <InputField
              label="Email Address"
              name="email"
              type="email"
              icon={Mail}
              placeholder="Enter you email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              placeholder="Enter your password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <label className="flex items-center gap-2 text-[#4a4a4a]">
                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                  className="h-4 w-4 accent-[#7b4f2e]"
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-[#8b5a2b] hover:underline">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#7b4f2e] py-3 font-semibold text-white transition hover:bg-[#663f23]"
            >
              Login
            </button>
          </form>

          <SocialLogin />

          <p className="mt-5 text-center text-sm text-[#4a4a4a]">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-[#8b5a2b] hover:underline">
              Sign Up
            </Link>
          </p>
        </section>

        <p className="mt-3 text-center text-xs text-[#4a4a4a]">
          By continuing, you agree to our{" "}
          <Link to="/terms" className="hover:underline">Terms &amp; Conditions</Link> and{" "}
          <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
        </p>
      </main>
    </div>
  );
}