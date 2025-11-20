import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getVehiclesAsync } from "../../features/Vehicles/VehiclesReducer";
import ListCard from "../ListCard/ListCard";
import 'bootstrap/dist/css/bootstrap.min.css';



export default function VehiclesList() {
    const dispatch = useDispatch();
    const vehicles = useSelector((state) => state.vehiclesStore.vehicles);


    useEffect(() => {
        dispatch(getVehiclesAsync());
    }, [dispatch]);

    return (
        <div>
            <h1>Vehicles</h1>

            {vehicles.length > 0 && (
                <ul className="list-group list-group-flush">
                    {vehicles.map((vehicle, index) => (
                        <ListCard className="li" key={index} item={vehicle}/>
                    ))}
                </ul>
            )}

            {vehicles.length === 0 && <p>Loading vehicles...</p>}
        </div>
    );
}