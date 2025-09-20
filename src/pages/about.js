import React, { useState, useEffect } from "react";
import NavBar from "../components/nav";

export function AboutPage() {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    const containerStyle = {
        maxWidth: "800px",
        margin: "50px auto",
        padding: "30px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0px 8px 25px rgba(0,0,0,0.15)",
        fontFamily: "Arial, sans-serif",
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(3px)",
        transition: "opacity 0.5s ease, transform 0.5s ease"
    };

    const titleStyle = {
        textAlign: "center",
        marginBottom: "30px",
        color: "#333",
        fontSize: "32px"
    };

    const paragraphStyle = {
        fontSize: "16px",
        lineHeight: "1.7",
        color: "#555",
        marginBottom: "20px"
    };

    const accentBlockStyle = {
        background: "#f0f4ff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
        borderLeft: "6px solid #4a90e2"
    };

    const centeredTextStyle = {
        textAlign: "center",
        fontSize: "18px",
        color: "#555",
        marginTop: "10px"
    };

    return (
        <div>
            <NavBar />
            <div style={containerStyle}>
                <h1 style={titleStyle}>About Me ℹ️</h1>

                <div style={accentBlockStyle}>
                    <p style={paragraphStyle}>
                      Hey! I made this website to show off the stuff I love doing. I spend way too much time tearing through Roblox and messing with crazy projects, and I also make YouTube videos you can check out on the Home page. This is my little corner of the internet where I get to do my thing—and if you stick around, you might see something Cool
                    </p>
                </div>

                <div style={accentBlockStyle}>
                    <p style={paragraphStyle}>
                        Our vision is to create a space where anyone can explore, create, and collaborate 
                        without limits. Stay tuned for updates and exciting content!
                    </p>
                </div>

    
            </div>
        </div>
    );
}

export default AboutPage;