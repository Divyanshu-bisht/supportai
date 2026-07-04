"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { motion } from "motion/react";
import "./embedclient.css";

function EmbedClient({ ownerId }: { ownerId: string }) {
  const navigate = useRouter();
  const [copied, setCopied] = useState(false);
  const embedCode = `<script
    src="${process.env.NEXT_PUBLIC_APP_URL}/chatbot.js"
    data-owner-id="${ownerId}">
</script>`;

  const copyCode = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="embedpage">
      <div className="embednav">
        <div className="embednav-inner">
          <div className="logo" onClick={() => navigate.push("/")}>
            SUPPORT<span className="logo-accent">AI</span>
          </div>
          <button className="back-btn" onClick={() => navigate.push("/dashboard")}>
            Back To Dashboard
          </button>
        </div>
      </div>

      <div className="embed main">
        <motion.div
          className="embed-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="embed-title">Embed Chatbot</h1>
          <p className="embed-desc">
            Copy and paste this code before <code className="inline-code">&lt;/body&gt;</code>
          </p>

          <div className="embedcode">
            <pre>{embedCode}</pre>
            <button className="copy-btn" onClick={copyCode}>
              {copied ? "Copied ✔" : "Copy"}
            </button>
          </div>

          <ol className="steps-list">
            <li>Copy the embed script</li>
            <li>Paste it before the closing body tag</li>
            <li>Reload your website</li>
          </ol>

          <div className="preview-section">
            <h2 className="preview-title">Live Preview</h2>
            <p className="preview-desc">This is how the chatbot will appear on your website</p>

            <div className="browser">
              <div className="browser-topbar">
                <span className="prevspan dot dot-red" />
                <span className="prevspan dot dot-yellow" />
                <span className="prevspan dot dot-green" />
                <span className="browser-url">your-website.com</span>
              </div>

              <div className="browser-content">
                <span className="placeholder-text">Website content goes here</span>

                <div className="chat-widget">
                  <div className="chat-header">
                    <span className="chat-title">Customer Support</span>
                    <span className="chat-close">✕</span>
                  </div>
                  <div className="chat-body">
                    <div className="msg msg-bot">Hi! How can I help you?</div>
                    <div className="msg msg-user">What is your return policy?</div>
                  </div>
                </div>

                <motion.div
                  className="chat-toggle"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                >
                  💬
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
export default EmbedClient;