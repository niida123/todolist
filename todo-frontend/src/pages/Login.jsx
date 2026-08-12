import { useState } from "react";
import api from "../services/api";
import "../styles/theme.css";

function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/login", form);

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            window.location.href = "/dashboard";

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="auth-screen">
            <div className="card auth-card">
                <div className="auth-card__brand">
                    <span className="auth-card__brand-mark">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M5 13l4 4L19 7"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </span>
                    <span className="auth-card__brand-name">Todo App</span>
                </div>

                <h1>Welcome back</h1>
                <p className="auth-card__subtitle">
                    Log in to see and manage your tasks.
                </p>

                {error && (
                    <div className="form-error-banner">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                            <path d="M12 8v5M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label className="form-label" htmlFor="login-email">
                            Email
                        </label>
                        <input
                            id="login-email"
                            className="form-input"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="login-password">
                            Password
                        </label>
                        <input
                            id="login-password"
                            className="form-input"
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-block">
                        Login
                    </button>
                </form>

                <div className="auth-card__footer">
                    Don't have an account? <a href="/register">Register</a>
                </div>
            </div>
        </div>
    );
}

export default Login;
