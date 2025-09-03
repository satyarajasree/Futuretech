import React, { useState, useEffect } from 'react';
import { FaFileAlt, FaPalette, FaTools, FaBug, FaRocket ,FaHeadset } from 'react-icons/fa';
import './OlCircleCards.css';
 
const OlCircleCards = () => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { icon: FaFileAlt, title: "Step 1", description: "Requirement Analysis" },
    { icon: FaPalette, title: "Step 2", description: "UI/UX Design" },
    { icon: FaTools, title: "Step 3", description: "Agile Development" },
    { icon: FaBug, title: "Step 4", description: "QA Testing" },
    { icon: FaRocket, title: "Step 5", description: "Deployment" },
    { icon: FaHeadset, title: "Step 6", description: "Ongoing Support" }
  ];
 
  const accentColors = [
    '#b8df4e',
    '#4cbccb',
    '#7197d3',
    '#ae78cb',
    '#7dc7a4',
    '#f078c2'
  ];
 
  // Auto-advance the active step (optional)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
   
    return () => clearInterval(timer);
  }, [steps.length]);
 
  return (
    <div className="ol-circle-cards-container">
      <h1 className="process-title">Our Process</h1>
      <div className="process-description">
        We follow a structured approach to deliver exceptional results
      </div>
     
      <ol className="steps-list">
        {steps.map((StepIcon, index) => (
          <li
            key={index}
            className={`step-item ${index === activeStep ? 'active' : ''}`}
            style={{ '--accent-color': accentColors[index % accentColors.length] }}
            onMouseEnter={() => setActiveStep(index)}
          >
            <div className="step-connector"></div>
            <div className="step-number">{index + 1}</div>
            <div className="icon-container">
              <StepIcon.icon className="step-icon" />
            </div>
            <div className="step-content">
              <div className="title">{StepIcon.title}</div>
              <div className="descr">{StepIcon.description}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};
 
export default OlCircleCards;