import './App.css'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";

import NewEventPage from "./pages/NewEventPage.jsx";
import EditEventPage from "./pages/EditEventPage.jsx";
import Layout from "./pages/Layout.jsx";
import EventRootLayoutPage from "./components/EventRootLayoutPage.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import {newEventAction} from "./components/EventForm.jsx";
import AuthenticationPage, {authenticationAction} from "./pages/AuthenticationPage.jsx";
import logoutAction from "./pages/Logout.js";
import {checkAuthLoader, tokenLoader} from "./util/auth.js";
import eventDetailsLoader from "./loaders/eventDetailsLoader.js";
import {Provider} from "react-redux";
import store from "./store/index.js";
import Dashboard from "./components/Dashboard.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

const router = createBrowserRouter([
    {
        path : '/',
        element: <Layout/>,
        errorElement: <ErrorPage />,
        loader: tokenLoader,
        id: 'root',
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: 'dashboard',
                element: (
                    <ProtectedRoute roles={[ 'Client']}>
                        <Dashboard/>
                    </ProtectedRoute>
                )
            },
            {
                path: 'auth',
                element: <AuthenticationPage/>,
                action: authenticationAction
            },
            {
                path: 'logout',
                action: logoutAction
            },
            {
                path: 'events',
                element: <EventRootLayoutPage/>,
                children: [
                    {
                        index: true,
                        lazy: async () => {
                            const module = await import ('./pages/EventsPage.jsx');
                            return {
                                Component: module.default,
                                loader: module.eventsLoader
                            }
                        }
                    },
                    {
                        path : ':eventId',
                        id: 'event-details',
                        loader: eventDetailsLoader,
                        children: [
                            {
                                index: true,
                                lazy: async () => {
                                    const module = await import ('./pages/EventDetailsPage.jsx');
                                    return {
                                        Component: module.default,
                                        action: module.deleteEventAction
                                    }
                                }
                            },
                            {
                                path : 'edit',
                                element: <EditEventPage/>,
                                action: newEventAction,
                                loader: checkAuthLoader
                            },
                        ]
                    },
                    {
                        path : 'new',
                        element: <NewEventPage/>,
                        action: newEventAction,
                        loader: checkAuthLoader
                    },
                ]
            },
        ]
    },
])
function App() {

  return (
    <Provider store={store}>
        <RouterProvider router={router} />
    </Provider>
  )
}

export default App
