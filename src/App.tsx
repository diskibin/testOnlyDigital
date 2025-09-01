import React from 'react';
import './styles/global.scss';
import datesJSON from './data/dates.json';
import { DatesBlock } from "./components";

export interface DateModel {
  startDate: number;
  endDate: number;
  title: string;
  mainDates: {
    year: number;
    text: string;
  }[]
}

function App() {
  return (
    <div className="App">
      <div className="main">
        <DatesBlock data={datesJSON} />
      </div>
    </div>
  );
}

export default App;
