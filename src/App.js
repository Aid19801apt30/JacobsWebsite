import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import HomePage from './pages/home';
import './App.css';
import SignupPage from "./pages/signup";
import LoginPage from "./pages/login";
import AboutPage from "./pages/about";
import ContactPage from "./pages/contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/signup",
    element: <SignupPage />
  },
    {
    path: "/login",
    element: <LoginPage />
  },
      {
    path: "/contact",
    element: <ContactPage />
  },
       {
    path: "/about",
    element: <AboutPage />
  },
]);

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App;
