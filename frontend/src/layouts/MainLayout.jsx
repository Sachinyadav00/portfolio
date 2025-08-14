import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Container from "../container/Container";

const MainLayout = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#f8fbff] via-[#eef7ff] to-[#dff8ff] overflow-hidden">
      {/* Mesh Gradient Blobs */}
      <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute top-40 -right-48 w-[500px] h-[500px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>

      {/* Page Content */}
      <div className="relative z-10">
        <Container>
          <Navbar />
          <main className="min-h-screen p-4">
            <Outlet />
          </main>
        </Container>
      </div>
    </div>
  );
};

export default MainLayout;
