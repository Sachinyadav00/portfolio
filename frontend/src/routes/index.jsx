import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import About from "../pages/About";
import Skills from "../pages/Skills";
import Contact from "../pages/Contact";
import App from "../App";
import Projects from "../pages/Projects";

let router = createBrowserRouter([
  {
    path: "/new",
    element: <MainLayout />,
    children: [
      {
        path: "about",
        element: <About />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "skills",
        element: <Skills />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "projects",
        element: <Projects />,
      },
    ],
  },
  {
    path: "/",
    element: <App />,
  },
]);

export default router;
