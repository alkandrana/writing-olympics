import ProgressBar from "./ProgressBar.jsx";

export default function Card({record, title, recordType}) {

    return (
        <>
            <h1 className="bg-dark p-2">{`${recordType[0].toUpperCase() + recordType.slice(1)} ${record.code}`} Details</h1>
            <div className="card mx-auto p-3 bg-dark text-light">
                <h5 className="card-title">{title}</h5>
                <ul className="card-body list-unstyled">
                    {Object.keys(record).map((key, index) => {
                        if (key === "progress"){
                            return (
                                <li key={index} className="p-1">
                                    Progress: {record[key]}%
                                    <ProgressBar percent={record[key]} />
                                </li>
                            )
                        }
                        else if (key !== "id") {
                            return (
                                <li className="p-1" key={index}>{`${key}: ${record[key]}`}</li>
                            )
                        }
                        })}
                    <li className="p-1">
                        {" "}
                        Actions:{" "}
                        <a href={`/${recordType}s/delete/${record.id}`} className="link-danger">
                            Delete
                        </a>{" "}
                        <a href={`/${recordType}s/edit/${record.id} `} className="link-primary">
                            Edit
                        </a>
                    </li>
                </ul>
            </div>
        </>
    )
}