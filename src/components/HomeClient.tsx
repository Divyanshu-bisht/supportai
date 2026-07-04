"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { button } from "motion/react-client";
import axios from "axios";
import { useRouter } from "next/navigation";
import "./homeclient.css";

function HomeClient({ email }: { email: string }) {
  const [loading, setLoading] = useState(false);
  const handleLogin = () => {
    setLoading(true);
    window.location.href = "/api/auth/login";
  };
  const firstLetter = email ? email[0].toUpperCase() : "";
  const [open, setOpen] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);
  const handler = (e: MouseEvent) => {
    if (popupRef.current && !popupRef.current.contains(e.target as Node))
      setOpen(false);
  };
  useEffect(() => {
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const features = [
    {
      title: "Plug & Play",
      desc: "Add the chatbot to your site with a single script tag.",
    },
    {
      title: "Admin Controlled",
      desc: "You control exactly what the AI knows and answers.",
    },
    {
      title: "Always Online",
      desc: "Your customers get instant support 24/7.",
    },
  ];
  const handleLogout = async () => {
    try {
      const result = await axios.get("/api/auth/logout");
      window.location.href = "/";
    } catch (error) {
      console.log(error);
    }
  };
  const navigate = useRouter();

  return (
    <div className="home">
      <motion.div
        className="Nav"
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="nav">
          <div className="homelogo">
            Support<span>AI</span>
          </div>
          {email ? (
            <div ref={popupRef} className="avatar-menu">
              {" "}
              <button className="avatar-button" onClick={() => setOpen(!open)}>
                {firstLetter}
              </button>
              <AnimatePresence>
                {open && (
                  <motion.div
                    className="avatar-dropdown"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    {" "}
                    <button
                      className="dropdown-item"
                      onClick={() => navigate.push("/dashboard")}
                    >
                      Dashboard
                    </button>
                    <button
                      className="dropdown-item logout-item"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              disabled={loading}
              className="homelogin"
            >
              {loading ? "Loading..." : "Login"}
            </button>
          )}
        </div>
      </motion.div>

      <section className="Hero">
        <div className="hero-cont">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="left"
          >
            <h1>
              AI Customer Support
              <br />
              Built for Modern Websites
            </h1>
            <p>
              Add a powerful AI chatbot to your website in minutes. Let your
              customrs get instant answers using your own business knowledge.
            </p>

            <div className="cta-group">
              {email ? (
                <button
                  className="btn-primary"
                  onClick={() => navigate.push("/dashboard")}
                >
                  Go To Dashboard
                </button>
              ) : (
                <button className="btn-primary" onClick={handleLogin}>
                  Get Started
                </button>
              )}

              <a className="btn-secondary" href="#features">
                Learn More
              </a>
            </div>
          </motion.div>
          <motion.div
            className="right"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="chat-card">
              <div className="chat-label">Live Chat Preview</div>
              <div className="messages">
                <div className="msg-user">Do you offer Cash On Delivery?</div>
                <div className="msg-bot">Yes, we offer Cash On Delivery.</div>
              </div>
              <motion.div
                className="chat-fab"
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                💬
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="features" className="features-section">
        <div className="features-container">
          <motion.h2
            className="features-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            Why Businesses Choose SupportAI
          </motion.h2>
          <div className="cards">
            {features.map((f, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: false }}
                className="card"
              >
                <h1 className="card-title">{f.title}</h1>
                <p className="card-desc">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <footer className="site-footer">
        &copy; {new Date().getFullYear()} SupprtAI. All rights reserved.
      </footer>
    </div>
  );
}

export default HomeClient;
