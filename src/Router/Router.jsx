import { createBrowserRouter } from "react-router";
import RootLayout from "../Pages/RootLayout/RootLayout";
import Home from "../Pages/Home/Home";
import JoinUs from "../Pages/JoinUs/JoinUs";
import Login from "../Pages/Login/Login";
import Meals from "../Pages/Meals/Meals";
import MealsDetails from "../Pages/MealsDetails/MealsDetails";
import Comments from "../Pages/Reviews/Comments/Comments";
import PrivateRoute from "../Components/PrivateRoute/PrivateRoute";
import Admin from "../Pages/Admin/Admin";

import AdminProfile from "../Pages/Admin/AdminProfile";
import AddMeal from "../Pages/Admin/AddMeal";

import AllReviews from "../Pages/Admin/AllReviews";
import ManageUsers from "../Pages/Admin/ManageUsers";
import ServeMeals from "../Pages/Admin/ServeMeals";
import UpcomingMeals from "../Pages/Admin/UpcomingMeals";
import AllMeals from "../Pages/Admin/AllMeals/AllMeals";
import Dashboard from "../Pages/Dashboard/Dashboard";
import Profile from "../Pages/Dashboard/Profile";
import DashboardLayout from "../Pages/Dashboard/DashboardLayout";
import RequestedMeals from "../Pages/Dashboard/RequestedMeals";
import MyPaymentHistory from "../Pages/Dashboard/MyPaymentHistory";
import MyReviews from "../Pages/Dashboard/MyReviews";
import MealsUpcoming from "../Pages/MealsUpcoming/MealsUpcoming";
import SubscriptionPayment from "../Pages/SubscriptionPayment/SubscriptionPayment";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/joinUs",
        Component: JoinUs,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/meals",
        element: (
          <PrivateRoute>
            <Meals></Meals>
          </PrivateRoute>
        ),
      },
      {
        path: "/mealsDetails/:id",
        Component: MealsDetails,
        loader: ({ params }) =>
          fetch(
            `https://final-project-server-two-zeta.vercel.app/meals/${params.id}`
          ).then((res) => res.json()),
      },
      {
        path: "/comments",
        Component: Comments,
      },
      {
        path: "/mealsUpcoming",
        element: (
          <PrivateRoute>
            <MealsUpcoming></MealsUpcoming>
          </PrivateRoute>
        ),
      },
      {
        path: "/subscriptionPayment/:id",
        element: <SubscriptionPayment></SubscriptionPayment>,
      },
      {
        path: "/*",
        element: <ErrorPage></ErrorPage>,
      },
    ],
  },
  {
    path: "/admin",
    element: <Admin></Admin>,
    children: [
      {
        index: true,
        element: <AdminProfile></AdminProfile>,
      },
      {
        path: "adminProfile",
        element: <AdminProfile></AdminProfile>,
      },
      {
        path: "addMeals",
        element: <AddMeal></AddMeal>,
      },
      {
        path: "allMeals",
        element: <AllMeals></AllMeals>,
      },
      {
        path: "allReviews",
        element: <AllReviews></AllReviews>,
      },
      {
        path: "manageUsers",
        element: <ManageUsers></ManageUsers>,
      },
      {
        path: "serveMeals",
        element: <ServeMeals></ServeMeals>,
      },
      {
        path: "upcomingMeals",
        element: <UpcomingMeals></UpcomingMeals>,
      },
      {
        path: "*",
        element: <ErrorPage></ErrorPage>,
      },
    ],
  },
  {
    path: "/dashboardLayout",
    element: <DashboardLayout></DashboardLayout>,
    children: [
      {
        index: true,
        element: <Profile></Profile>,
      },
      {
        path: "profile",
        element: <Profile></Profile>,
      },
      {
        path: "requestedMeals",
        element: <RequestedMeals></RequestedMeals>,
      },
      {
        path: "paymentHistory",
        element: <MyPaymentHistory></MyPaymentHistory>,
      },
      {
        path: "myReviews",
        element: <MyReviews></MyReviews>,
      },
      {
        path: "*",
        element: <ErrorPage></ErrorPage>,
      },
    ],
  },
]);
