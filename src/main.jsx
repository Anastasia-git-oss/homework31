
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { configureStore } from '@reduxjs/toolkit';
import  peopleReducer from './features/People/PeopleReducer.js';
import planetsReducer from './features/Planets/PlanetsReducer.js';
import vehiclesReducer from './features/Vehicles/VehiclesReducer.js';
import { Provider } from 'react-redux';

const store = configureStore({
  reducer: {
    peopleStore: peopleReducer,
    planetsStore: planetsReducer,
    vehiclesStore: vehiclesReducer,
  },
});



createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
  
)
