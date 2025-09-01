import React from 'react';
import './BackgroundLines.scss';

export const BackgroundLines: React.FC = () => {
  return (
    <div className="lines-container">
      <div className="vertical-line line-1"></div>
      <div className="vertical-line line-2"></div>
      <div className="vertical-line line-3"></div>
      <div className="horizontal-line"></div>
      <div className="circle"></div>
    </div>
  );
};
