import { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      showMessage("Please enter your email and password.");
      return;
    }

    // Frontend demonstration only
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (
        email.trim().toLowerCase() === "admin@wastra.com" &&
        password === "Admin123"
      ) {
        showMessage(
          "Demo login successful! Backend authentication is not connected yet.",
          "success",
        );
      } else {
        showMessage("Invalid email or password. Please try again.");
      }
    }, 600);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      showMessage("Please enter your admin email address first.");
      return;
    }

    showMessage(
      "Password recovery is not connected yet. Please contact the system administrator.",
    );
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left branding section */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-brand p-12 text-white lg:flex xl:p-16">
        <div>
          <h1 className="font-heading text-4xl font-bold tracking-wide">
            WASTRA
          </h1>
          <p className="mt-2 text-sm tracking-[0.25em] text-white/70">
            FASHION & LIFESTYLE
          </p>
        </div>

        <div className="relative z-10 max-w-lg">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-white/70">
            Administration Portal
          </p>

          <h2 className="font-heading text-5xl font-bold leading-tight xl:text-6xl">
            Manage Your Store.
            <span className="mt-2 block text-amber-100">
              Shape the Experience.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-7 text-white/75">
            Welcome to the WASTRA administration portal. Manage products,
            customers and your store operations from one place.
          </p>
        </div>

        <div className="relative z-10 border-t border-white/20 pt-6">
          <p className="text-sm text-white/60">
            © 2026 WASTRA. All rights reserved.
          </p>
        </div>

        <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -right-12 h-72 w-72 rounded-full border border-white/10" />
      </section>

      {/* Right login section */}
      <section className="flex min-h-screen w-full items-center justify-center bg-cream px-5 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <h1 className="font-heading text-3xl font-bold text-brand">
              WASTRA
            </h1>
            <p className="mt-1 text-xs tracking-[0.2em] text-stone-500">
              ADMINISTRATION PORTAL
            </p>
          </div>

          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-widest text-brand">
              Welcome Back
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold text-stone-800 sm:text-4xl">
              Admin Login
            </h2>

            <p className="mt-3 text-sm leading-6 text-stone-500">
              Enter your administrator credentials to access the dashboard.
            </p>
          </div>

          {forgotMode ? (
            <form onSubmit={handleForgotPassword} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-medium text-stone-700"
                >
                  Admin Email Address
                </label>

                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setMessage("");
                  }}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              {message && (
                <p
                  role="status"
                  className={`rounded-lg border p-3 text-sm ${
                    messageType === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-brand px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Request Password Recovery
              </button>

              <button
                type="button"
                onClick={() => {
                  setForgotMode(false);
                  setMessage("");
                }}
                className="w-full text-sm font-medium text-brand hover:underline"
              >
                Back to Admin Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-medium text-stone-700"
                >
                  Email Address
                </label>

                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setMessage("");
                  }}
                  placeholder="admin@wastra.com"
                  required
                  className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-sm font-medium text-stone-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3.5 pr-16 text-sm outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 px-4 text-sm font-medium text-stone-500 hover:text-brand"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-brand"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(true);
                    setMessage("");
                  }}
                  className="text-sm font-medium text-brand hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border p-3 text-sm ${
                    messageType === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-brand px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing In..." : "Sign In to Dashboard"}
              </button>
            </form>
          )}

          <p className="mt-8 text-center text-xs leading-5 text-stone-400">
            Authorized personnel only. If you need assistance, contact your
            system administrator.
          </p>
        </div>
      </section>
    </div>
  );
}
