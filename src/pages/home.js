import React, { useEffect } from "react";
import NavBar from "../components/nav";
import SplitText from "../components/magic-component";

const handleAnimationComplete = () => {
    console.log('All letters have animated!');
};

export function HomePage() {

    const fetchRobloxData = async () => {
        const res = await fetch("https://auth.roblox.com")
        const json = await res.json()
        console.log("json is back ==> ", json)
    }



    return (
        <div>
            <NavBar />
            <div className="contentContainer">
                <SplitText
                    text="JACOB'S WEBSITE"
                    className="text-2xl font-semibold text-center"
                    delay={100}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ fontFamily: "Arial", fontSize: 50, fontWeight: 800, opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0, fontSize: 50, fontFamily: "Arial", fontWeight: 800, }}
                    font
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                    onLetterAnimationComplete={handleAnimationComplete}
                />
                <p>
                    Hello, my name is Jacob, and I have a friend named Joshua Setterfield, who I know from school. He’s really talented at computing and always does exceptionally well. I’m showing him this website because I thought it would impress him.
                </p>

                <div className="gameLogos">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/1/1e/Roblox_Logo_2025.png" alt="Roblox" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/1200px-Steam_icon_logo.svg.png" alt="Steam" />
                    <img src="https://i.pinimg.com/originals/7f/c4/9c/7fc49c4adbc07dfa36156c131d4c4f7a.jpg" alt="Minecraft" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Xbox_one_logo.svg/2048px-Xbox_one_logo.svg.png" alt="Xbox" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/PlayStation_logo.svg/2560px-PlayStation_logo.svg.png" alt="PlayStation" />

                    <img
                        alt="discord"
                        src="https://pngimg.com/uploads/discord/discord_PNG8.png"
                    />
                    <img src="https://tr.rbxcdn.com/30DAY-AvatarHeadshot-6C305740DBB1A4A53C460EE40E9EA8A0-Png/150/150/AvatarHeadshot/Webp/noFilter" />
                </div>
                <div className="photoRow">

                    <div className="imageContainer">
                        <img src="/my_roblox.png" />
                    </div>
                    <div className="imageContainer">
                        <iframe 

                            frameborder="0" 
                            src="https://livecounts.io/embed/youtube-live-subscriber-counter/UCumoSUIS7eCxEir0h6I6KqQ" 
                            style={{ border: 0, width: 400, height: "100%",}}
                        />
                    </div>

                    <div className="subToMeContainer">
                        <h1>Sub to me :)</h1>

                        <p
                            style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
                            onClick={() => window.open("https://www.youtube.com/@JacobTheGamerr", "_blank")}
                        >
                            Youtube Channel pls click me :)



                        </p>
                    </div>
                </div>

            

            </div>
        </div>
    )
}
export default HomePage