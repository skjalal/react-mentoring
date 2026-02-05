import {
  RouterProvider,
  createBrowserRouter,
  Navigate,
  type DataRouter,
  type RouteObject,
} from "react-router";

import HomePage from "./pages/Home.tsx";
import SessionsPage from "./pages/Sessions.tsx";
import SessionPage from "./pages/Session.tsx";
import Root from "./pages/Root.tsx";
import "./App.css";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate replace to="/react-mentoring" />,
  },
  {
    path: "/react-mentoring",
    element: <Root />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      { path: "sessions", element: <SessionsPage /> },
      { path: "sessions/:id", element: <SessionPage /> },
    ],
  },
];

const router: DataRouter = createBrowserRouter(routes);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
