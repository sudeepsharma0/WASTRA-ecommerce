import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import { Navbar, InputField, SocialLogin } from "../../components/auth/AuthUI";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  agree: false,
};

function validate(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address";
  if (form.password.length < 8)
    errors.password = "Password must be at least 8 characters";
  if (!form.confirmPassword)
    errors.confirmPassword = "Please confirm your password";
  else if (form.confirmPassword !== form.password)
    errors.confirmPassword = "Passwords do not match";
  if (!form.agree) errors.agree = "You must accept the terms to continue";
  return errors;
}

export default function RegisterPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      // TODO: call your register API here
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f6f1] font-['Inter']">
      <Navbar />

      <main className="px-4 py-8 sm:py-12">
        <section className="mx-auto w-full max-w-140 border border-[#b9b0a8] bg-[#e5d9cc] px-5 py-8 sm:px-14">
          <h1 className="text-center font-['Playfair_Display'] text-3xl font-bold text-black sm:text-4xl">
            Create Your Account
          </h1>
          <p className="mt-2 text-center font-['Playfair_Display'] text-sm text-[#8b5a2b] sm:text-base">
            Join Poshak and start shopping your favourites
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <InputField
              label="Full Name"
              name="fullName"
              icon={User}
              placeholder="Enter your full name"
              autoComplete="name"
              value={form.fullName}
              onChange={handleChange}
              error={errors.fullName}
            />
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
              placeholder="Create a Password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />
            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              icon={Lock}
              placeholder="Create Password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />

            <div>
              <div className="flex items-start justify-center gap-2">
                <input
                  id="agree"
                  name="agree"
                  type="checkbox"
                  checked={form.agree}
                  onChange={handleChange}
                  className="h-5 w-5 shrink-0 accent-[#7b4f2e]"
                />
                <p className="text-sm text-[#8b5a2b]">
                  <label htmlFor="agree">I agree to </label>
                  the{" "}
                  <Link to="/terms" className="hover:underline">Terms &amp; Conditions</Link> and{" "}
                  <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
                </p>
              </div>
              {errors.agree && (
                <p className="mt-1 text-center text-xs text-red-700">{errors.agree}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#7b4f2e] py-3 font-semibold text-white transition hover:bg-[#663f23] focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              Create Account
            </button>
          </form>

          <SocialLogin />

          <p className="mt-5 text-center text-sm text-[#4a4a4a]">
            Already have an Account ?{" "}
            <Link to="/login" className="font-semibold text-[#8b5a2b] hover:underline">
              Login
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}