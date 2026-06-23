import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { config } from "../config";
import "./styles/CallToAction.css";

const CallToAction = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const whatsappNumber = "917861071815";
  const hireMessage = `Hello Kishan,

I recently viewed your portfolio and was very impressed by the quality of your work. I am interested in discussing a potential project with you.

Your skills in 3D Web Development look good.

My details:
Name: 
Company/Project: 

Looking forward to hearing from you!`;

  const encodedHireMessage = encodeURIComponent(hireMessage);
  const hireLink = `https://wa.me/${whatsappNumber}?text=${encodedHireMessage}`;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="cta-section">
      <div className="cta-buttons">
        <Link 
          to="/play" 
          className="cta-btn cta-btn-play" 
          data-cursor="disable"
          target={isMobile ? "_self" : "_blank"}
          rel="noopener noreferrer"
        >
          Play With Me →
        </Link>
        
        <a 
          href={hireLink} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="cta-btn cta-btn-hire"
          data-cursor="disable"
        >
          Chat with me →
        </a>
      </div>
    </div>
  );
};

export default CallToAction;
