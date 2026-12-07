import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Homepage from "./pages/Homepage.jsx";
import ContentPage from "./pages/ContentPage.jsx";
import FrontOffice from "./components/layouts/FrontOffice.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import CoursesList from "./pages/CoursesList.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import ChristmasGifts from "./pages/ChristmasGifts.jsx";
import ChristmasGiftDetails from "./pages/ChristmasGiftDetails.jsx";



const routes = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <FrontOffice />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/courses", element: <CoursesList /> },
      { path: "/courses/:courseId", element: <CourseDetails /> },
      { path: "/prendas-natal", element: <ChristmasGifts /> },
      { path: "/prendas-natal/:productId", element: <ChristmasGiftDetails /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={routes} />;
}
