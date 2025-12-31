import { useMemo, useState } from "react";

function useFormView() {
  const [step, setStep] = useState<"view" | "form">("view");

  const isStepView = useMemo(() => step == "view", [step]);
  const isStepForm = useMemo(() => step == "form", [step]);

  const changeViewToForm = () => {
    setStep("form");
  };

  const changeFormToView = () => {
    setStep("view");
  };

  return {
    step,
    isStepForm,
    isStepView,
    changeViewToForm,
    changeFormToView,
  };
}

export default useFormView;
