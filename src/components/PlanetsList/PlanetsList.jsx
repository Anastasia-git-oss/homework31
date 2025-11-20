import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getPlanetsAsync } from "../../features/Planets/PlanetsReducer";
import ListCard from "../ListCard/ListCard";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function PlanetsList() {
    const dispatch = useDispatch();
    const {planets} = useSelector((state) => state.planetsStore);


    useEffect(() => {
        dispatch(getPlanetsAsync());
    }, [dispatch]);


    return (
        <div>
            <h1>Planets</h1>

            {planets.length > 0 && (
                <ul className="list-group list-group-flush">
                    {planets.map((planet, index) => (
                        <ListCard className="li" key={index} item={planet} />
                    ))}
                </ul>
            )}

            {planets.length === 0 && <p>Loading planets...</p>}


        </div>
    );
}
