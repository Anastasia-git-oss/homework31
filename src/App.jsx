import React from 'react';
import PeopleList from './components/PeopleList/PeopleList.jsx';
import PlanetsList from './components/PlanetsList/PlanetsList.jsx';
import VehiclesList from './components/VehiclesList/VehiclesList.jsx';
import './App.css'

function App() {
  

  return (
    <>
      <div className='box'>
        <PeopleList />
        <PlanetsList />
        <VehiclesList />
      </div>
    </>
  )
}

export default App
