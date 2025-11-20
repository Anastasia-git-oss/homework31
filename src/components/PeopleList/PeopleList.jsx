import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getPeopleAsync } from "../../features/People/PeopleReducer";
import ListCard from "../ListCard/ListCard";



export default function PeopleList() {
    const dispatch = useDispatch();
    const people = useSelector((state) => state.peopleStore.people);


    useEffect(() => {
        dispatch(getPeopleAsync());
    }, [dispatch]);


    return (
        <div>
            <h1>People</h1>

            {people.length > 0 && (
                <ul className="list-group list-group-flush">
                    {people.map((person, index) => (
                        <ListCard className="li" key={index}  item={person}/>
                    ))}
                </ul>
            )}

            {people.length === 0 && <p>Loading people...</p>}
            
        </div>
    );
}