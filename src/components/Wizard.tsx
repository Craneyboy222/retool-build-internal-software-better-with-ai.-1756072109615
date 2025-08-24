import React, { useState } from 'react';

interface WizardProps {
  steps: {
    title: string;
    content: React.ReactNode;
  }[];
}

export const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="wizard">
      <div className="step-content">{steps[currentStep].content}</div>
      <div className="actions flex justify-between mt-4">
        <button
          onClick={prevStep}
          className="btn" 
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button
          onClick={nextStep}
          className="btn"
          disabled={currentStep === steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
};
