import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar.jsx";

export default function Card({record, title, recordType}) {

    return (
        <>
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
                        <Link to={`/${recordType}s/delete/${record.id}`} className="link-danger">
                            Delete
                        </Link>{" "}
                        <Link to={`/${recordType}s/edit/${record.id} `} className="link-primary">
                            Edit
                        </Link>
                    </li>
                </ul>
            </div>
        </>
    )
}