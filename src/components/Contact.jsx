import React from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: false }}
      className="py-20 bg-black text-white"
    >
      <div className="container mx-auto px-6">

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mb-4">
          Get <span className="text-purple-500">In Touch</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Have a project in mind or looking for a developer? I'd love to hear
          from you. Fill out the form below and I'll get back to you as soon as
          possible.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Card */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800"
          >
            <h3 className="text-2xl font-semibold mb-8">
              Contact Information
            </h3>

            <div className="space-y-8">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p>tinku.avenue@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <p>+91 9905827147</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p>Ranchi, Jharkhand</p>
                </div>
              </div>
            </div>

            {/* Social */}

            <div className="mt-10">

              <h4 className="text-lg font-semibold mb-4">
                Follow Me
              </h4>

              <div className="flex gap-4">

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-zinc-800 hover:bg-purple-600 flex items-center justify-center transition"
                >
                  <FaGithub />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-zinc-800 hover:bg-purple-600 flex items-center justify-center transition"
                >
                  <FaLinkedin />
                </a>

              </div>

            </div>

          </motion.div>

          {/* Right */}

          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 space-y-6"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-purple-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-purple-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-purple-500"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none resize-none focus:border-purple-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-xl font-semibold transition duration-300"
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </motion.section>
  );
};

export default Contact;