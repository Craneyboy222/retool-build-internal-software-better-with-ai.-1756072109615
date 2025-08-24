import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
  onStepClick: (step: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={`cursor-pointer ${
              index <= currentStep ? 'bg-indigo-600' : 'bg-gray-300'
            } h-8 w-8 flex items-center justify-center rounded-full text-white`}
            onClick={() => onStepClick(index)}
            aria-label={`Step ${index + 1}: ${step}`}
          >
            {index + 1}
          </div>
          {index < steps.length - 1 && <div className="flex-auto border-t-2 transition duration-500 ease-in-out border-gray-300"></div>}
        </div>
      ))}
    </div>
  );
};
