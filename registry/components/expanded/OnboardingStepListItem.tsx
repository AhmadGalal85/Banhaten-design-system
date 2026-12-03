import {
  CheckCircle as MaterialCheckCircleIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500";

import "./onboardingStepListItem.css";

export type OnboardingStepState = "finished" | "active" | "inactive";

export type OnboardingStepListItemProps = {
  className?: string;
  dir?: "ltr" | "rtl";
  label?: string;
  showLeadingLine?: boolean;
  showTrailingLine?: boolean;
  state?: OnboardingStepState;
};

export function OnboardingStepListItem({
  className = "",
  dir,
  label,
  showLeadingLine = true,
  showTrailingLine = true,
  state = "finished",
}: OnboardingStepListItemProps) {
  const isFinished = state === "finished";
  const isActive = state === "active";
  const isInactive = state === "inactive";

  return (
    <div
      className={[
        "ds-onboarding-step",
        `ds-onboarding-step--${state}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      dir={dir}
    >
      <span className="ds-onboarding-step__line-wrap" aria-hidden="true">
        {isFinished && showLeadingLine && <span className="ds-onboarding-step__line ds-onboarding-step__line--leading" />}
        {isFinished && <CheckCircleIcon />}
        {isFinished && showTrailingLine && <span className="ds-onboarding-step__line ds-onboarding-step__line--trailing" />}
        {isActive && <span className="ds-onboarding-step__line ds-onboarding-step__line--active" />}
        {isInactive && <span className="ds-onboarding-step__line ds-onboarding-step__line--inactive" />}
      </span>
      {label && <span className="ds-onboarding-step__label">{label}</span>}
    </div>
  );
}

function CheckCircleIcon() {
  return (
    <span className="ds-onboarding-step__check-slot" aria-hidden="true">
      <MaterialCheckCircleIcon
        className="ds-onboarding-step__check"
      />
    </span>
  );
}
