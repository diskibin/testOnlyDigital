import React from 'react';
import './Dates.scss';

export interface DatesProps {
  id: number;
  firstDate: number;
  lastDate: number;
}

export const Dates: React.FC<DatesProps> = ({ id, firstDate, lastDate }) => {
  return (
    <div className="dates">
      <p className={"dateText leftDateText leftDateText-" + id}>{firstDate}</p>
      <p className={"dateText rightDateText rightDateText-" + id}>{lastDate}</p>
    </div>
  );
};
