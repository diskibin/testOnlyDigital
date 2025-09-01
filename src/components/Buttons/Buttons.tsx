import React from 'react';
import './Buttons.scss';
import { DateModel } from "../../App";

export interface ButtonsProps {
  dates: DateModel[];
  currentDate: number;
  changeDate(date: number): void;
}

export const Buttons: React.FC<ButtonsProps> = ({ currentDate, changeDate, dates }) => {
  return (
    <div className="buttons">
      <p className="buttonsText">0{currentDate + 1}/0{dates.length}</p>
      <button className="button buttonLeft" onClick={() => changeDate(currentDate - 1)}
              disabled={currentDate === 0}>{"<"}</button>
      <button className="button buttonRight" onClick={() => changeDate(currentDate + 1)}
              disabled={currentDate === dates.length - 1}>{">"}</button>
    </div>
  );
};
