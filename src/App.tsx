import { RouterProvider, createBrowserRouter } from "react-router"
import { SiteLayout } from "./components"
import Home from "./pages/Home"
import Portfolio from "./pages/Portfolio"
import PropertyPage from "./pages/Property"
import Journal from "./pages/Journal"
import Experience from "./pages/Experience"
import Studio from "./pages/Studio"
import Privacy from "./pages/Privacy"
import PropGPT from "./pages/PropGPT"
import Locker from "./pages/Locker"

const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: Home },
      { path: "portfolio", Component: Portfolio },
      { path: "portfolio/:slug", Component: PropertyPage },
      { path: "propgpt", Component: PropGPT },
      { path: "locker", Component: Locker },
      { path: "journal", Component: Journal },
      { path: "experience", Component: Experience },
      { path: "studio", Component: Studio },
      { path: "privacy", Component: Privacy },
      { path: "*", Component: Home },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
