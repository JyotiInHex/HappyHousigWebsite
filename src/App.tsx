import { RouterProvider, createBrowserRouter } from "react-router"
import { SiteLayout } from "./components"
import Home from "./pages/Home"
import Portfolio from "./pages/Portfolio"
import PropertyPage from "./pages/Property"
import Platform from "./pages/Platform"
import Journal from "./pages/Journal"
import Experience from "./pages/Experience"
import Studio from "./pages/Studio"

const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: Home },
      { path: "portfolio", Component: Portfolio },
      { path: "portfolio/:slug", Component: PropertyPage },
      { path: "platform", Component: Platform },
      { path: "journal", Component: Journal },
      { path: "experience", Component: Experience },
      { path: "studio", Component: Studio },
      { path: "*", Component: Home },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
