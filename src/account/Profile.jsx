import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function Profile(){
    const url = import.meta.env.VITE_API_URL;
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchUserData(){
            const res = await fetch(`${url}/manage/info`, { credentials: "include" });
            if (res.ok){
                const content = await res.json();
                setProfile(content);
                console.log("User data: ", content);
            } else if (res.status == 401){
                setError("You are not logged in. Redirecting...");
                navigate("/account/login");
            } else {
                setError(`An error occurred: ${res.status}`);
            }
        }
        fetchUserData();
    }, []);

    return profile && (
        <>
        {error && <div className="text-danger">{error}</div>}
        <h1>Profile</h1>
        <div>
            {Object.keys(profile).map((k, i) => (
                <p key={i}>{`${k}: ${profile[k]}`}</p>
            ))}
        </div>
        </>
    )
}