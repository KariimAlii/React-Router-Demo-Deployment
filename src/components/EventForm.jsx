import {Form, useActionData, useNavigate, useNavigation, redirect} from 'react-router-dom';
import classes from './styles/EventForm.module.css';

function EventForm({ method, event }) {
    const data = useActionData();
  const navigate = useNavigate();

  //! get information about the currently active route transition
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  function cancelHandler() {
    navigate('..');
  }
    //! this <Form> on submit triggers the action of the currently active route
  return (
    <Form method={method} className={classes.form}>
        {data && data.errors && (
            <ul>
                {Object.values(data.errors).map(err => (
                    <li key={err}>{err}</li>
                ))}
            </ul>
        )}
      <p>
        <label htmlFor="title">Title</label>
        <input id="title" type="text" name="title" required defaultValue={event && event.title} />
      </p>
      <p>
        <label htmlFor="image">Image</label>
        <input id="image" type="url" name="image" required defaultValue={event && event.image} />
      </p>
      <p>
        <label htmlFor="date">Date</label>
        <input id="date" type="date" name="date" required defaultValue={event && event.date} />
      </p>
      <p>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows="5" required defaultValue={event && event.description} />
      </p>
      <div className={classes.actions}>
        <button type="button" onClick={cancelHandler} disabled={isSubmitting}>
          Cancel
        </button>
        <button disabled={isSubmitting}>{isSubmitting ? 'Submitting ...' : 'Save'}</button>
      </div>
    </Form>
  );
}

export default EventForm;



export async function newEventAction({request, params}) {
    const method = request.method;
    const data = await request.formData();

    const eventData = {
        title: data.get('title'),
        image: data.get('image'),
        date: data.get('date'),
        description: data.get('description'),
    };

    const baseUrl = import.meta.env.VITE_API_URL;

    let url = `${baseUrl}/events`;

    if (method === 'PATCH') {
        const eventId = params.eventId;
        url = `${baseUrl}/events/${eventId}`;
    }

    const response = await fetch(url, {
        method,
        body: JSON.stringify(eventData),
        headers: {
            'Content-Type': 'application/json',
        }
    });

    if (response.status === 422) {
        return response;
    }

    if (!response.ok) {
        throw new Response(
            JSON.stringify({message: "Could not save event."}),
            {status: 500}
        )
    }

    return redirect('/events');
}