import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { Navbar, InputField } from "../../components/auth/AuthUI";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    // TODO: call your forgot-password API here, then show the message
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#f9f6f1] font-['Inter']">
      <Navbar />

      <main className="px-4 py-8 sm:py-12">
        <section className="mx-auto w-full max-w-140 bg-[#e5d9cc] px-5 py-8 sm:px-14">
          <h1 className="text-center font-['Playfair_Display'] text-3xl font-bold text-black sm:text-4xl">
            Forgot Password
          </h1>
          <p className="mt-2 text-center text-sm text-[#8b5a2b]">
            Enter your email and we'll send you a reset link
          </p>

          {sent ? (
            <p role="status" className="mt-6 text-center text-sm text-black">
              If an account exists for <strong className="break-all">{email}</strong>, a reset
              link has been sent.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <InputField
                label="Email Address"
                name="email"
                type="email"
                icon={Mail}
                placeholder="Enter your email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                error={error}
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#7b4f2e] py-3 font-semibold text-white transition hover:bg-[#663f23]"
              >
                Send Reset Link
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-sm">
            <Link to="/login" className="font-semibold text-[#8b5a2b] hover:underline">
              Back to Login
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}