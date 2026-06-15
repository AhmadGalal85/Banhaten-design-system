import { CircleCheckIcon } from "lucide-react";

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
  dir = "ltr",
  label,
  showLeadingLine = true,
  showTrailingLine = true,
  state = "finished",
}: OnboardingStepListItemProps) {
  const rtl = dir === "rtl";
  const isFinished = state === "finished";
  const isActive = state === "active";
  const isInactive = state === "inactive";

  return (
    <div
      className={[
        "ds-onboarding-step",
        `ds-onboarding-step--${state}`,
        rtl ? "ds-onboarding-step--rtl" : "ds-onboarding-step--ltr",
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
    <CircleCheckIcon
      aria-hidden="true"
      className="ds-onboarding-step__check"
      height="20"
      strokeWidth={2.25}
      width="20"
    />
  );
}
