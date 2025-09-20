import React, { useState } from "react";
import NavBar from "../components/nav";

export function LoginPage() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
    };

    // ✅ Inline styles
    const containerStyle = {
        display: "flex",
        flexDirection: "column",
        alignItems: 'center',
        maxWidth: "400px",
        margin: "50px auto",
        padding: "30px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.1)",
        fontFamily: "Arial, sans-serif"
    };

    const titleStyle = {
        textAlign: "center",
        marginBottom: "20px",
        color: "#333"
    };

    const formStyle = {
        display: "flex",
        flexDirection: "column",
        width: "100%"
    };

    const labelStyle = {
        margin: "10px 0 5px",
        fontWeight: "bold",
        fontSize: "14px",
        color: "#444"
    };

    const inputStyle = {
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        marginBottom: "15px",
        fontSize: "14px"
    };

    const buttonStyle = {
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        background: "#53575bff",
        color: "white",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer"
    };

    const linkStyle = {
        textAlign: "center",
        marginTop: "15px",
        fontSize: "14px",
        color: "#666"
    };

    const anchorStyle = {
        color: "#4a90e2",
        textDecoration: "none",
        fontWeight: "bold"
    };

    return (
        <div>
            <NavBar />
            <div style={containerStyle}>
                 <span style={{ display: 'flex', flexDirection: "row"}}>
                    <h1 style={titleStyle}>Login</h1>
                        <img 
                            src="/login.png"
                                style={{
                                    width: 40,
                                    height: 40,
                                    marginLeft: 15,
                                }}
                        />
                </span>

                <form style={formStyle} onSubmit={handleSubmit}>
                    <label style={labelStyle} htmlFor="email">Email</label>
                    <input
                        style={inputStyle}
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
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
                    />

                    <p style={{ marginTop: 10, textAlign: "center" }}>Login functionality is still under development, and it may not work properly at this time</p>

                    <button style={buttonStyle} type="submit">Log In</button>

                    <p style={linkStyle}>
                        Don't have an account?{" "}
                        <a href="/signup" style={anchorStyle}>Sign up</a>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;
