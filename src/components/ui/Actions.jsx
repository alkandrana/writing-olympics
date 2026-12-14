import { Link } from "react-router-dom";
export default function Action({name, link = null, clicker = null}) {
    // actions: edit, delete, view, add
    return link ? (
        <Link className="p-3" to={link}>{name[0].toUpperCase() + name.slice(1)}</Link>
        ) : (
            <button className="btn btn-link" type='button' onClick={clicker}>
                {name[0].toUpperCase() + name.slice(1)}
            </button>
        )
}