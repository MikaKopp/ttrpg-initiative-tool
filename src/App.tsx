import './App.css';

import { useEffect } from 'react';
import { supabase } from './utils/supabase';

import InitiativeTrackerViewport from './components/InitiativeTrackerViewport';
import ControlPanel from './components/ControlPanel';

import { mockActors } from './data/mockActors';

export default function App() {
  return (
    <main className="h-screen bg-[#1e1e1e] text-white overflow-hidden">
      <div className="flex h-full">
        
        {/* Main content area */}
        <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
          <div className="w-full max-w-[1600px]">
            <InitiativeTrackerViewport
              actors={mockActors}
            />
          </div>
        </div>

        {/* Right-side control panel */}
        <ControlPanel widthClassName="w-[320px]" />
      </div>
    </main>
  );
}