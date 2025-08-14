import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaCode } from "react-icons/fa";

const About = () => {
  return (
    <motion.div
    id="journey"
      className="p-8 max-w-3xl mx-auto bg-white rounded-2xl shadow-lg mt-20"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}

    >
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800">Sachin Yadav</h1>
        <p className="text-lg text-gray-600 flex items-center justify-center gap-2">
          <FaCode className="text-blue-500" /> Full Stack Developer
        </p>
      </div>

      {/* Intro */}
      <p className="text-gray-700 text-center leading-relaxed mb-6">
        I’m a passionate Full Stack Developer with expertise in building dynamic,
        responsive, and user-focused web applications. My goal is to turn ideas
        into seamless digital experiences while continuously learning and
        improving my craft.
      </p>

      {/* Education */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <FaGraduationCap className="text-blue-500" /> Education
      </h2>
      <div className="space-y-4">
        <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
          <h3 className="font-bold">Bachelor of Computer Applications (BCA)</h3>
          <p className="text-gray-600">Pt. Neki Ram Sharma Government College</p>
          <p className="text-sm text-gray-500">2020 - 2023 • CGPA: 7.68</p>
        </div>
        <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
          <h3 className="font-bold">Master of Computer Applications (MCA)</h3>
          <p className="text-gray-600">Maharshi Dayanand University</p>
          <p className="text-sm text-gray-500">2023 - 2025 • CGPA: 7.27</p>
        </div>
      </div>

      {/* Location */}
      <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2 flex items-center gap-2">
        <FaMapMarkerAlt className="text-red-500" /> Location
      </h2>
      <p className="text-gray-700">Gurugram, Haryana, India</p>
    </motion.div>
  );
};

export default About;
