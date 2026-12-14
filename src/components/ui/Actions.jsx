export default function Action({name, link = null, clicker = null}) {
    // actions: edit, delete, view, add
    return link ? (
        <a className="p-3" href={link}>{name[0].toUpperCase() + name.slice(1)}</a>
        ) : (
            <button className="btn btn-link" type='button' onClick={clicker}>
                {name[0].toUpperCase() + name.slice(1)}
            </button>
        )
}