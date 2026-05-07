import { useState } from 'react'

import './App.css'
import InitiativeCard from './components/InitiativeCard';

function App() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold">
        TTRPG Initiative Tool ⚔️
      </h1>
      <InitiativeCard initiative={15} hp={69} maxHp={69} name={'Grog the Mighty'} armorClass={0} speed={0} passivePerception={0} spellSaveDc={0}/>
    </div>
  );
}

export default App;