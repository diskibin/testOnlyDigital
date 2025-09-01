import React from 'react';
import './Title.scss';

export interface TitleProps {
  title: string
}

export const Title: React.FC<TitleProps> = ({ title }) => {
  return (
    <div className="title">
      <p className="titleText">{title}</p>
    </div>
  );
};
