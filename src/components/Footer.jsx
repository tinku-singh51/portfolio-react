import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800">
      <div className="container mx-auto px-6 py-8">
        <div className="pt-3 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Tinku Kumar Singh. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;