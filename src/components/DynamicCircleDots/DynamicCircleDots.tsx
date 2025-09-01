import React, { useState, useEffect } from 'react';
import './DynamicCircleDots.scss';
import { DateModel } from "../../App";
import gsap from "gsap";

export interface DynamicCircleDotsProps {
  id: number;
  data: DateModel[];
  radius: number;
  selectedDate: number;
  onClick(date: number): void;
}

export const DynamicCircleDots: React.FC<DynamicCircleDotsProps> = ({ id, data, radius, selectedDate, onClick }) => {
  const [dots, setDots] = useState<{ id: number, x: number, y: number }[]>([]);
  const [isHovered, setIsHovered] = useState<number | null>(null);

  useEffect(() => {
    const newDots: { id: number, x: number, y: number }[] = [];
    const numDots = data.length;
    const angleIncrement = ((2 * Math.PI) / numDots);

    for (let i = 0; i < numDots; i++) {
      const angle = (i * angleIncrement);
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      newDots.push({ id: i, x, y });
    }
    setDots(newDots);
  }, [data, radius]);

  useEffect(() => {
    const rotation = (360 / data.length) * (data.length - selectedDate - 1);
    gsap.to('.dotsMain-' + id, {
      rotation: rotation,
      duration: 1,
    });
    gsap.to(['.dotSelected-' + id, '.dotArea-' + id], {
      rotation: -rotation,
      duration: 1,
    });
  }, [data, selectedDate]);

  const hover = (date: number | null) => {
    const prevDate = isHovered;
    if (selectedDate === date || date === prevDate) return null;
    setIsHovered(date)
    if (date !== null) {
      gsap.to(document.getElementById('dot-' + date + id), {
        width: 56,
        height: 56,
        backgroundColor: '#F4F5F9',
        duration: 0.3,
      });
      gsap.to(document.getElementById('dotText-' + date + id), {
        opacity: 1,
        delay: 0.1,
        duration: 0.3,
      });
    } else {
      gsap.to(document.getElementById('dot-' + prevDate + id), {
        width: 6,
        height: 6,
        backgroundColor: '#42567A',
        duration: 0.3,
      });
      gsap.to(document.getElementById('dotText-' + prevDate + id), {
        opacity: 0,
        delay: 0.1,
        duration: 0.3,
      });
    }
  };

  return (
    <>
      <div className={"dotsMain dotsMain-" + id} style={{ position: 'absolute' }}>
        {dots.map((dot, index) => (
          <div
            key={dot.id}
            className={index === selectedDate ? "dotSelected dotSelected-" + id : "dotArea dotArea-" + id}
            onMouseEnter={() => hover(dot.id)}
            onMouseLeave={() => hover(null)}
            onClick={() => onClick(dot.id)}
            style={{left: dot.x, top: dot.y}}
          >
            {index === selectedDate ?
              <p>{dot.id + 1}</p> :
              <div id={"dot-" + dot.id + id} className="dot">
                <p id={"dotText-" + dot.id + id} className="dotText">{dot.id + 1}</p>
              </div>
            }
            </div>
              ))}
          </div>
      <div className="selectedTextArea">
        <p className="selectedText"
           style={{ left: dots[dots.length - 1]?.x + 45, top: dots[dots.length - 1]?.y - 15 }}>{data[selectedDate].title}</p>
      </div>
    </>
  );
};
