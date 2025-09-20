import React, { useState, useEffect } from "react";
import NavBar from "../components/nav";

export function ContactPage() {
  const [animate, setAnimate] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setAnimate(true);
    const storedMessages = JSON.parse(localStorage.getItem("contactMessages")) || [];
    setMessages(storedMessages);
    storedMessages.forEach((msg, i) => console.log(`Message ${i + 1}:`, msg));
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMessages = [...messages, formData];
    setMessages(newMessages);
    localStorage.setItem("contactMessages", JSON.stringify(newMessages));
    setFormData({ name: "", email: "", message: "" });
  };

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    maxWidth: "500px", // medium size
    margin: "40px auto",
    padding: "30px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0px 6px 18px rgba(0,0,0,0.12)",
    fontFamily: "Arial, sans-serif",
    opacity: animate ? 1 : 0,
    transform: animate ? "translateY(0)" : "translateY(5px)",
    transition: "opacity 0.5s ease, transform 0.5s ease"
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
    fontSize: "26px" // medium headline
  };

  const accentBlockStyle = {
    background: "#f0f4ff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px",
    borderLeft: "5px solid #4a90e2",
    fontSize: "14px",
    color: "#555",
    lineHeight: "1.5"
  };

  const formStyle = { display: "flex", flexDirection: "column", width: "100%" };
  const labelStyle = { margin: "10px 0 5px", fontWeight: "bold", fontSize: "13px", color: "#444" };

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "12px",
    fontSize: "13px",
    transition: "border 0.2s, box-shadow 0.2s"
  };

  const inputFocusStyle = { border: "1px solid #4a90e2", boxShadow: "0 0 6px rgba(74,144,226,0.3)" };
  const textareaStyle = { ...inputStyle, height: "100px", resize: "vertical" };

  const buttonStyle = {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#4a90e2",
    color: "white",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background 0.2s, transform 0.1s"
  };

  const buttonHoverStyle = { background: "#357ABD", transform: "scale(1.02)" };

  const fieldAnimationStyle = (delay) => ({
    opacity: animate ? 1 : 0,
    transform: animate ? "translateY(0)" : "translateY(5px)",
    transition: `opacity 0.4s ease ${delay}s, transform 0.4s ease ${delay}s`
  });

  return (
    <div>
      <NavBar />
      <div style={containerStyle}>
        <span style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
          <h1 style={titleStyle}>Contact Us</h1>
          <img src="/contact.png" style={{ width: 34, height: 34, marginLeft: 12 }} />
        </span>

        <div style={accentBlockStyle}>
          Have questions, feedback, or just want to say hello? Fill out the form below—we’ll reply as soon as possible!
        </div>

        <form style={formStyle} onSubmit={handleSubmit}>
          <label style={labelStyle} htmlFor="name">Name</label>
          <input
            style={{ ...inputStyle, ...fieldAnimationStyle(0.1) }}
            type="text"
            id="name"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            onFocus={(e) => Object.assign(e.currentTarget.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.currentTarget.style, inputStyle)}
          />

          <label style={labelStyle} htmlFor="email">Email</label>
          <input
            style={{ ...inputStyle, ...fieldAnimationStyle(0.2) }}
            type="email"
            id="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            required
            onFocus={(e) => Object.assign(e.currentTarget.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.currentTarget.style, inputStyle)}
          />

          <label style={labelStyle} htmlFor="message">Message</label>
          <textarea
            style={{ ...textareaStyle, ...fieldAnimationStyle(0.3) }}
            id="message"
            name="message"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
            required
            onFocus={(e) => Object.assign(e.currentTarget.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.currentTarget.style, textareaStyle)}
          />

          <button
            type="submit"
            style={{ ...buttonStyle, ...fieldAnimationStyle(0.4) }}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, buttonHoverStyle)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, buttonStyle)}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
