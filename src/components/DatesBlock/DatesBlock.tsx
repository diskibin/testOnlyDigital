import React, { useState, useEffect } from 'react';
import './DatesBlock.scss';
import { BackgroundLines, Buttons, Dates, DynamicCircleDots, SwipeableInfo, Title } from "../../components";
import gsap from 'gsap';
import { DateModel } from "../../App";

export interface DatesBlockProps {
  data: DateModel[];
}

export const DatesBlock: React.FC<DatesBlockProps> = ({ data }) => {
  const [dates] = useState<DateModel[]>(data);
  const [id, setId] = useState(0);
  const [currentDate, setCurrentDate] = useState(data.length - 1);
  const [previousDate, setPreviousDate] = useState(data.length - 1);
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    setId(Math.floor(Math.random() * (99999 - 1 + 1) + 99999))
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const changeDate = (date: number) => {
    setCurrentDate(date)
    gsap.to('.swipeableInfoArea-' + id, {
      opacity: 0,
      duration: 0.3,
    });
    gsap.to('.leftDateText-' + id, {
      textContent: dates[date].startDate,
      duration: 1,
      snap: { textContent: 1 },
    });
    gsap.to('.rightDateText-' + id, {
      textContent: dates[date].endDate,
      duration: 1,
      snap: { textContent: 1 },
      onComplete: function(){
        setPreviousDate(date);
        gsap.to('.swipeableInfoArea-' + id, {
          opacity: 1,
          duration: 0.3,
        });
      }
    });
  };

  return (
    <div className="datesBlockArea">
      <BackgroundLines />
      <Title title={"Исторические \nдаты"} />
      <DynamicCircleDots id={id} data={dates} radius={(13 * dimensions.width) / 100} selectedDate={currentDate} onClick={changeDate} />
      <Dates id={id} firstDate={dates[dates.length - 1].startDate} lastDate={dates[dates.length - 1].endDate} />
      <Buttons dates={dates} currentDate={currentDate} changeDate={changeDate} />
      <SwipeableInfo id={id} datesInfo={dates[previousDate].mainDates} />
    </div>
  );
}
