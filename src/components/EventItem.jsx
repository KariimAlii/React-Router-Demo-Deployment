import classes from './styles/EventItem.module.css';
import {Link, useRouteLoaderData, useSubmit} from "react-router-dom";

function EventItem({ event }) {
    const token = useRouteLoaderData('root')
    const submit = useSubmit();
  function startDeleteHandler() {

    const proceed = window.confirm('Are you sure?');

    if(proceed) {
        //! first parameter : formData that can be accessed in the action ==> [[ const data = await request.formData(); ]]
        //! second parameter : form attributes object { method , action }
        submit(null, { method: 'delete' })

        // ! if you need another path other than the currently active path
        // ! submit(null, { method: 'delete', action: '/different-path'})
    }
  }

  return (
    <article className={classes.event}>
      <img src={event.image} alt={event.title} />
      <h1>{event.title}</h1>
      <time>{event.date}</time>
      <p>{event.description}</p>
        {token && <menu className={classes.actions}>
            <Link to="edit">Edit</Link>
            <button onClick={startDeleteHandler}>Delete</button>
        </menu>}
    </article>
  );
}

export default EventItem;
