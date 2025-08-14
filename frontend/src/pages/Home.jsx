// import React from "react";
// import heroImage from "../assets/hero.jpeg";

// export default function Home() {
//   return (
//     <section className="min-h-screen flex items-center justify-center px-6">
//       <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center gap-12">
//         {/* Left: Text */}
//         <div className="flex-1 space-y-6">
//           {/* Badge */}
//           <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-medium shadow-lg">
//             🚀 Full Stack Engineer
//           </div>

//           {/* Headline */}
//           <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
//             I build <span className="text-cyan-500">high-performance</span> web
//             apps that feel effortless
//           </h1>

//           {/* Subtitle */}
//           <p className="text-lg text-gray-700 leading-relaxed max-w-lg">
//             From idea to deployment — I handle everything: pixel-perfect UI,
//             scalable backend, and smooth integrations.
//           </p>

//           {/* Social Proof - Generic */}
//           <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
//             <span>💡 Passionate about problem-solving</span>
//             <span>⚡ Focused on performance & UX</span>
//           </div>

//           {/* CTAs */}
//           <div className="flex gap-4 pt-4">
//             <a
//               href="#projects"
//               className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow hover:opacity-90 transition"
//             >
//               View Projects
//             </a>
//             <a
//               href="#contact"
//               className="px-6 py-3 border border-cyan-500 text-cyan-500 rounded-lg hover:bg-cyan-500 hover:text-white transition"
//             >
//               Hire Me
//             </a>
//           </div>
//         </div>

//         {/* Right: Circular Image */}
//         <div className="flex-shrink-0">
//           <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-xl border-4 border-white bg-gradient-to-b from-cyan-50 to-white hover:shadow-2xl transition">
//             <img
//               src={heroImage}
//               alt="Sachin Developer"
//               className="w-full h-full object-cover object-center transform hover:scale-105 transition duration-700 ease-out"
//             />
//             {/* Glow Border */}
//             <div className="absolute inset-0 ring-2 ring-cyan-500/30 rounded-full pointer-events-none"></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import heroImage from "../assets/hero.jpeg";

export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left: Text */}
        <div className="flex-1 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-medium shadow-lg">
            🚀 Full Stack Engineer
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            I build <span className="text-cyan-500">high-performance</span> web
            apps that feel effortless
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-700 leading-relaxed max-w-lg">
            From idea to deployment — I handle everything: pixel-perfect UI,
            scalable backend, and smooth integrations.
          </p>

          {/* Social Proof - Generic */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
            <span>💡 Passionate about problem-solving</span>
            <span>⚡ Focused on performance & UX</span>
          </div>

          {/* CTAs */}
          <div className="flex gap-4 pt-4">
            {/* View Projects: hidden on small screens */}
            <a
              href="#projects"
              className="hidden sm:inline-flex px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow hover:opacity-90 transition"
            >
              View Projects
            </a>

            {/* Get Resume: visible only on small screens */}
            <a
              href="https://drive.google.com/uc?export=download&id=1A1SIOf45XAo38MqS_cvJYTSVN65k8m9D"
              className="inline-flex sm:hidden px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow hover:opacity-90 transition"
            >
              Get Resume
            </a>

            {/* Hire Me Button */}
            <a
              href="#contact"
              className="px-6 py-3 border border-cyan-500 text-cyan-500 rounded-lg hover:bg-cyan-500 hover:text-white transition"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Right: Circular Image */}
        <div className="flex-shrink-0">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-xl border-4 border-white bg-gradient-to-b from-cyan-50 to-white hover:shadow-2xl transition">
            <img
              src={heroImage}
              alt="Sachin Developer"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition duration-700 ease-out"
            />
            {/* Glow Border */}
            <div className="absolute inset-0 ring-2 ring-cyan-500/30 rounded-full pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
