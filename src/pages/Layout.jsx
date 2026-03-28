import MainNavigation from "../components/MainNavigation.jsx";
import {Outlet, useLoaderData, useNavigation, useSubmit} from "react-router-dom";
import {useEffect} from "react";
import {getTokenDuration} from "../util/auth.js";

export default function Layout() {
    const token = useLoaderData();
    const submit = useSubmit();
    useEffect(() => {
        if(!token) {
            return;
        }

        if(token === 'EXPIRED') {
            submit(null, { action: '/logout', method: 'post' })
        }

        const tokenDuration = getTokenDuration();

        setTimeout(() => {
            submit(null, { action: '/logout', method: 'post' })
        }, tokenDuration) //! 1 hour
    }, [token, submit])

    const navigation = useNavigation();
    //! navigation.state ===> 'idle' || 'loading' || 'submitting';
    return (
        <>
            <h1>{import.meta.env.VITE_API_URL}</h1>
            <MainNavigation/>
            <main>
                {navigation.state === 'loading' && <p>Loading.....</p>}
                <Outlet/>
            </main>
        </>
    )
}