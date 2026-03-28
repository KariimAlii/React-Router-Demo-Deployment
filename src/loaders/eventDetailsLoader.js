import {getAuthToken} from "../util/auth.js";

export default async function eventDetailsLoader({request, params}) {
    // request.url ✅✅
    // params.eventId ✅✅
    //!  const {eventId} = useParams(); ❌❌ you can't use hooks inside a loader
    const token = getAuthToken();
    const baseUrl = import.meta.env.VITE_API_URL;
    const response = await fetch(`${baseUrl}/events/${params.eventId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if(!response.ok) {
        throw new Response(
            JSON.stringify({ message: "Could not fetch selected event" }),
            { status: 500 }
        );
    }

    return response;
}