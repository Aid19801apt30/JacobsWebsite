import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import NavBar from "../components/nav";

export function SignupPage() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [captchaVerified, setCaptchaVerified] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCaptcha = (value) => {
        if (value) {
            setCaptchaVerified(true);
        } else {
            setCaptchaVerified(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!captchaVerified) {
            alert("⚠️ Please complete the CAPTCHA before signing up.");
            return;
        }
        console.log("Form submitted:", formData);
        alert("✅ Account created successfully!");
    };

    // ✅ Inline styles
    const containerStyle = {
        maxWidth: "400px",
        margin: "50px auto",
        padding: "30px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.1)",
        fontFamily: "Arial, sans-serif"
    };

    const titleStyle = { textAlign: "center", marginBottom: "20px", color: "#333" };
    const formStyle = { display: "flex", flexDirection: "column" };
    const labelStyle = { margin: "10px 0 5px", fontWeight: "bold", fontSize: "14px", color: "#444" };
    const inputStyle = { padding: "10px", borderRadius: "8px", border: "1px solid #ccc", marginBottom: "15px", fontSize: "14px" };
    const buttonStyle = { padding: "12px", border: "none", borderRadius: "8px", background: "grey", color: "white", fontSize: "16px", fontWeight: "bold", cursor: "pointer" };
    const linkStyle = { textAlign: "center", marginTop: "15px", fontSize: "14px", color: "#666" };
    const anchorStyle = { color: "#4a90e2", textDecoration: "none", fontWeight: "bold" };

    return (
        <div>
            <NavBar />
            <div style={containerStyle}>
                <h1 style={titleStyle}>Create an Account 🧾</h1>

                <form style={formStyle} onSubmit={handleSubmit}>
                    <label style={labelStyle} htmlFor="username">Username</label>
                    <input
                        style={inputStyle}
                        type="text"
                        id="username"
                        name="username"
                        placeholder="Enter your username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />

                    <label style={labelStyle} htmlFor="email">Email</label>
                    <input
                        style={inputStyle}
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label style={labelStyle} htmlFor="password">Password</label>
                    <input
                        style={inputStyle}
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    <h1 style={{ marginBottom: 0}}>SIGNUP IS IN BETA</h1>
                    <p style={{ marginTop: 10, textAlign: "center" }}>This website is currently under development, and some features may not work properly.</p>

                    <button style={buttonStyle} type="submit" disabled>Sign Up</button>

                    <p style={linkStyle}>
                        Already have an account?{" "}
                        <a href="/login" style={anchorStyle}>Log in</a>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default SignupPage;
