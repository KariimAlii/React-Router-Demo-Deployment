import EventsList from '../components/EventsList';
import {useLoaderData} from "react-router-dom";

export default function EventsPage() {
    const response = useLoaderData();
    if(response.isError) {
        return <p>{response.message}</p>
    }
    const events = response.events;
    return (
        <EventsList events={events} />
    );
}

export async function eventsLoader() {
    const baseUrl = import.meta.env.VITE_API_URL;
    const response = await fetch(`${baseUrl}/events`);

    if (!response.ok) {
        throw new Response(
            JSON.stringify({ message: "Could not fetch events" }),
            { status: 500 }
        );
    } else {
        return response;
    }
}
