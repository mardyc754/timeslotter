type FormStepIndicatorProps = {
  stepName: string;
  rectangleColorClass: string;
};

const FormStepIndicator = ({
  stepName,
  rectangleColorClass
}: FormStepIndicatorProps) => {
  const fontColor = rectangleColorClass.includes('primary') ? 'white' : 'black';

  return (
    <div className="flex w-full md:w-1/3">
      {/* rectangle */}
      <div
        className={`relative flex h-[4rem] w-full items-center justify-center ${rectangleColorClass}`}
      >
        <p className={`font-emphasize text-${fontColor}`}>{stepName}</p>
      </div>
    </div>
  );
};

export default FormStepIndicator;
