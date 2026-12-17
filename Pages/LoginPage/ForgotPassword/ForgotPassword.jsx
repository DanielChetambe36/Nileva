
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
    forgotPasswordAction,
    verifyResetOtpAction,
    resetPasswordAction
} from "../../../redux/slices/auth/authActions";

import "./ForgotPassword.css";

function ForgotPassword() {
    const dispatch = useDispatch();

    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [resetToken, setResetToken] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [resendSeconds, setResendSeconds] = useState(0);

  useEffect(() => {
    if (step !== 2 || resendSeconds <= 0) return;

    const timer = setInterval(() => {
        setResendSeconds((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(timer);
}, [step, resendSeconds]);

    // STEP 1: Request OTP
    const handleRequestOtp = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        try {
            setLoading(true);

            await dispatch(
                forgotPasswordAction(email.trim())
            ).unwrap();

          setStep(2);
          setResendSeconds(60);
          setSuccess("If an account matches that email, an OTP will be sent.");
        } catch (err) {
            setError(
                typeof err === "string"
                    ? err
                    : "Unable to process your request. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // STEP 2: Verify OTP
    const handleVerifyOtp = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (!/^\d{6}$/.test(otp)) {
            setError("Enter the six-digit OTP sent to your email.");
            return;
        }

        try {
            setLoading(true);

            const result = await dispatch(
                verifyResetOtpAction({
                    email: email.trim(),
                    otp
                })
            ).unwrap();

            const response = result?.data ?? result;
            const token = response?.resetToken;

            if (!token) {
                setError(
                    "OTP was accepted, but the server did not return a reset token."
                );
                return;
            }

            setResetToken(token);
            setStep(3);
            setSuccess("OTP verified. You can now create a new password.");
        } catch (err) {
            setError(
                typeof err === "string"
                    ? err
                    : "Invalid or expired OTP. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // STEP 3: Reset password
    const handleResetPassword = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (newPassword.length < 8) {
            setError("Your password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("The passwords do not match.");
            return;
        }

        if (!resetToken) {
            setError("Your password reset session has expired. Request a new OTP.");
            return;
        }

        try {
            setLoading(true);

            await dispatch(
                resetPasswordAction({
                    resetToken,
                    newPassword
                })
            ).unwrap();

            setStep(4);
            setSuccess("Your password has been changed successfully.");
        } catch (err) {
            setError(
                typeof err === "string"
                    ? err
                    : "Password reset failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
  };
  

const handleResendOtp = async () => {
    if (resendSeconds > 0 || loading) return;

    setError("");
    setSuccess("");

    try {
        setLoading(true);

        await dispatch(
            forgotPasswordAction(email.trim())
        ).unwrap();

        setResendSeconds(60);

        setSuccess(
            "If an account matches that email, a new OTP will be sent."
        );

        setOtp("");
    } catch (err) {
        setError(
            typeof err === "string"
                ? err
                : "Unable to resend OTP. Please try again."
        );
    } finally {
        setLoading(false);
    }
};


    const handleBackToEmail = () => {
        setStep(1);
        setOtp("");
        setError("");
        setSuccess("");
    };

    return (
        <div className="forgot-page">
            <div className="forgot-card">

                <div className="forgot-brand">
                    <div className="forgot-logo">TP</div>
                    <h2>TradePulse <span>ShopX</span></h2>
                    <p>Smart Retail. Smarter Connections.</p>
                </div>

                <div className="forgot-progress">
                    <span className={step >= 1 ? "active" : ""}>1</span>
                    <div className={step >= 2 ? "active-line" : ""}></div>
                    <span className={step >= 2 ? "active" : ""}>2</span>
                    <div className={step >= 3 ? "active-line" : ""}></div>
                    <span className={step >= 3 ? "active" : ""}>3</span>
                </div>

                {error && (
                    <div className="forgot-message error-message">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="forgot-message success-message">
                        {success}
                    </div>
                )}

                {step === 1 && (
                    <form onSubmit={handleRequestOtp}>
                        <h2>Forgot Password?</h2>
                        <p className="forgot-description">
                            Enter your registered email address. We will send
                            you a verification code if an account matches.
                        </p>

                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Sending OTP..." : "Send OTP"}
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={handleVerifyOtp}>
                        <h2>Verify Your Email</h2>
                        <p className="forgot-description">
                            Enter the six-digit verification code sent to
                            <strong> {email}</strong>.
                        </p>

                        <label>Verification Code</label>
                        <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            placeholder="Enter 6-digit OTP"
                            maxLength={6}
                            value={otp}
                            onChange={(e) =>
                                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                            }
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Verifying..." : "Verify OTP"}
                         </button>
                        <div className="resend-otp-container">
                        <span>Didn't receive the code?</span>

                        <button
                            type="button"
                            className="resend-otp-button"
                            onClick={handleResendOtp}
                            disabled={resendSeconds > 0 || loading}
                        >
                            {loading
                                ? "Sending..."
                                : resendSeconds > 0
                                    ? `Resend OTP in ${resendSeconds}s`
                                    : "Resend OTP"}
                        </button>
                    </div>
              
                        <button
                            type="button"
                            className="forgot-secondary-button"
                            onClick={handleBackToEmail}
                        >
                            Change Email
                        </button>
                    </form>
                )}

                {step === 3 && (
                    <form onSubmit={handleResetPassword}>
                        <h2>Create New Password</h2>
                        <p className="forgot-description">
                            Choose a strong password for your TradePulse ShopX account.
                        </p>

                        <label>New Password</label>
                        <input
                            type="password"
                            placeholder="Enter new password"
                            autoComplete="new-password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />

                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            placeholder="Confirm new password"
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Updating Password..." : "Reset Password"}
                        </button>
                    </form>
                )}

                {step === 4 && (
                    <div className="forgot-complete">
                        <div className="forgot-success-icon">✓</div>
                        <h2>Password Reset Complete!</h2>
                        <p className="forgot-description">
                            Your password has been updated. You can now sign in
                            using your new password.
                        </p>

                        <Link to="/login" className="forgot-login-link">
                            Continue to Login
                        </Link>
                    </div>
                )}

                {step !== 4 && (
                    <div className="forgot-footer">
                        <Link to="/login">← Back to Login</Link>
                    </div>
                )}

                <div className="forgot-company">
                    Powered by TradePulse Technologies
                </div>

            </div>
        </div>
    );
}

export default ForgotPassword;
