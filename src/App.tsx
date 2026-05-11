import './App.css'


import { useEffect } from 'react';
import { supabase } from './utils/supabase';

import InitiativeTrackerViewport from './components/InitiativeTrackerViewport';

import { mockActors } from './data/mockActors';

export default function App() {
  return (
    <main className="min-h-screen bg-[#1e1e1e] text-white overflow-hidden">
      <div className="flex min-h-screen items-center justify-center">
        <div className="w-full max-w-[1600px]">
          <InitiativeTrackerViewport
            actors={mockActors}
          />
        </div>
      </div>
    </main>
  );
}