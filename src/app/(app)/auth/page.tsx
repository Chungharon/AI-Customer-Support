"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { trpc } from "@/trpc/client";

type UserType = "senior" | "caregiver" | null;

// ---------------------- Password Input Component ----------------------
interface PasswordInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  id,
  label,
  value,
  onChange,
  placeholder,
}) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <div className="password-input-container">
        <input
          id={id}
          type={visible ? "text" : "password"}
          className="form-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? "🙈" : "👁️"}
        </button>
      </div>
    </div>
  );
};

function AuthPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const qp = searchParams.get("mode");
    setMode(qp === "signup" ? "signup" : "login");
  }, [searchParams]);

  const [selectedUserType, setSelectedUserType] = useState<UserType>(null);
  const [showRegistration, setShowRegistration] = useState(false);

  const showSignup = () => setMode("signup");
  const showLogin = () => {
    setShowRegistration(false);
    setMode("login");
  };

  const selectUserType = (type: UserType) => setSelectedUserType(type);

  // Login states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Signup states
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [signupSuccess, setSignupSuccess] = useState("");

  // ---------------------- TRPC Hooks ----------------------
  const loginMutation = trpc.auth.login.useMutation({
    onSuccess: () => {
      router.push("/dashboard");
    },
    onError: (error: { message: any }) => {
      setLoginError(error.message || "Failed to log in.");
    },
  });

  const registerMutation = trpc.auth.register.useMutation({
    onSuccess: () => {
      setSignupSuccess("Registration successful! You can now log in.");
      if (selectedUserType === "senior") {
        router.push("/senior/onboarding");
      } else {
        router.push("/caregiver/onboarding");
      }
    },
    onError: (error: { message: any }) => {
      setSignupError(error.message || "Failed to register.");
    },
  });

  // ---------------------- Login Handler ----------------------
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!loginEmail || !loginPassword) {
      setLoginError("Please enter valid credentials");
      return;
    }

    await loginMutation.mutateAsync({
      email: loginEmail,
      password: loginPassword,
    });
  };

  // ---------------------- Signup Handler ----------------------
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");
    setSignupSuccess("");

    if (signupPassword !== confirmPassword) {
      setSignupError("Passwords do not match");
      return;
    }

    if (!agreeTerms) {
      setSignupError("You must agree to the Terms of Service");
      return;
    }

    // Transform full name to valid username
    const username = signupName
      .toLowerCase()
      .replace(/\s+/g, "_") // Replace spaces with underscores
      .replace(/_{2,}/g, "_")
      .substring(0, 20);

    await registerMutation.mutateAsync({
      email: signupEmail,
      password: signupPassword,
      name: signupName,
      username: username,
    });
  };

  return (
    <div className="auth-page">
      <header className="header">
        <div className="header-content">
          <Link href="/" className="logo">
            <div className="logo-icon"></div>
            <span>June</span>
          </Link>
          <Link href="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </header>

      <div className="main-container">
        <div className="auth-card">
          {/* ---------------------- Login ---------------------- */}
          {mode === "login" && (
            <div id="loginForm">
              <h1>Welcome Back</h1>
              <p className="subtitle">
                Sign in to continue your journey with June
              </p>

              {loginError && (
                <div className="error-message" role="alert">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label htmlFor="loginEmail" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="loginEmail"
                    type="email"
                    className="form-input"
                    placeholder="your.email@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>

                <PasswordInput
                  id="loginPassword"
                  label="Password"
                  value={loginPassword}
                  onChange={setLoginPassword}
                  placeholder="Enter your password"
                />

                <div className="form-checkbox">
                  <input id="rememberMe" type="checkbox" />
                  <label htmlFor="rememberMe">Remember me for 30 days</label>
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary ${
                    loginMutation.isPending ? "loading" : ""
                  }`}
                >
                  {loginMutation.isPending ? "Signing in..." : "Sign In"}
                </button>
              </form>

              <div className="toggle-section">
                <p>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="toggle-link as-link"
                    onClick={showSignup}
                  >
                    Get Started
                  </button>
                </p>
                <p>
                  <button type="button" className="toggle-link as-link">
                    Forgot your password?
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* ---------------------- Signup ---------------------- */}
          {mode === "signup" && (
            <div id="signupForm">
              <h1>Join June</h1>
              <p className="subtitle">
                Create your account and start your journey
              </p>

              {signupError && (
                <div className="error-message">{signupError}</div>
              )}
              {signupSuccess && (
                <div className="success-message">{signupSuccess}</div>
              )}

              {!showRegistration ? (
                <div id="userTypeStep">
                  <div className="user-type-selection">
                    <button
                      type="button"
                      className={`user-type-card ${
                        selectedUserType === "senior" ? "selected" : ""
                      }`}
                      onClick={() => selectUserType("senior")}
                    >
                      <div className="user-type-icon">👤</div>
                      <h3>I'm a Senior</h3>
                      <p>Sign up for an AI assistant for yourself</p>
                    </button>

                    <button
                      type="button"
                      className={`user-type-card ${
                        selectedUserType === "caregiver" ? "selected" : ""
                      }`}
                      onClick={() => selectUserType("caregiver")}
                    >
                      <div className="user-type-icon">🤝</div>
                      <h3>I'm a Caregiver</h3>
                      <p>Support and monitor one or more seniors</p>
                    </button>
                  </div>

                  {(selectedUserType === "senior" ||
                    selectedUserType === "caregiver") && (
                    <div className="additional-info">
                      <div className="info-title">
                        For{" "}
                        {selectedUserType === "senior"
                          ? "Seniors"
                          : "Caregivers"}
                        :
                      </div>
                      <p>
                        {selectedUserType === "senior"
                          ? "June is your AI companion with daily check-ins, reminders, and wellbeing updates."
                          : "Support multiple seniors with alerts and health reports through June."}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    id="continueBtn"
                    className="btn btn-primary"
                    disabled={!selectedUserType}
                    onClick={() => setShowRegistration(true)}
                  >
                    {selectedUserType
                      ? `Continue as ${
                          selectedUserType === "senior"
                            ? "Senior"
                            : "Caregiver"
                        }`
                      : "Continue"}
                  </button>
                </div>
              ) : (
                <div id="registrationStep">
                  <div style={{ textAlign: "left", marginBottom: "1.5rem" }}>
                    <button
                      type="button"
                      className="btn btn-secondary back-inline"
                      onClick={() => setShowRegistration(false)}
                    >
                      ← Back
                    </button>
                  </div>

                  <form onSubmit={handleSignup}>
                    <div className="form-group">
                      <label htmlFor="signupName" className="form-label">
                        Full Name
                      </label>
                      <input
                        id="signupName"
                        type="text"
                        className="form-input"
                        placeholder="Enter your full name"
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="signupEmail" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="signupEmail"
                        type="email"
                        className="form-input"
                        placeholder="your.email@example.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="signupPhone" className="form-label">
                        Phone Number
                      </label>
                      <input
                        id="signupPhone"
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 123-4567"
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        required
                      />
                    </div>

                    <PasswordInput
                      id="signupPassword"
                      label="Create Password"
                      value={signupPassword}
                      onChange={setSignupPassword}
                      placeholder="Create a strong password"
                    />

                    <PasswordInput
                      id="confirmPassword"
                      label="Confirm Password"
                      value={confirmPassword}
                      onChange={setConfirmPassword}
                      placeholder="Re-enter your password"
                    />

                    <div className="form-checkbox">
                      <input
                        id="agreeTerms"
                        type="checkbox"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        required
                      />
                      <label htmlFor="agreeTerms">
                        I agree to the <a href="#">Terms of Service</a> and{" "}
                        <a href="#">Privacy Policy</a>
                      </label>
                    </div>

                    <div className="form-checkbox">
                      <input
                        id="emailUpdates"
                        type="checkbox"
                        checked={emailUpdates}
                        onChange={(e) => setEmailUpdates(e.target.checked)}
                      />
                      <label htmlFor="emailUpdates">
                        Send me helpful tips and updates about June
                      </label>
                    </div>

                    <button
                      type="submit"
                      className={`btn btn-primary ${
                        registerMutation.isPending ? "loading" : ""
                      }`}
                    >
                      {registerMutation.isPending
                        ? "Creating account..."
                        : "Create Account"}
                    </button>
                  </form>
                </div>
              )}

              <div className="toggle-section">
                <p>
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="toggle-link as-link"
                    onClick={showLogin}
                  >
                    Sign in here
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default function AuthPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthPageInner />
    </Suspense>
  );
}