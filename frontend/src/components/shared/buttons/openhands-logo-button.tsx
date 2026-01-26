import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import DevMind AILogo from "#/assets/branding/devmind-logo.svg?react";
import { I18nKey } from "#/i18n/declaration";
import { StyledTooltip } from "#/components/shared/buttons/styled-tooltip";

export function DevMind AILogoButton() {
  const { t } = useTranslation();

  const tooltipText = t(I18nKey.BRANDING$OPENHANDS);
  const ariaLabel = t(I18nKey.BRANDING$OPENHANDS_LOGO);

  return (
    <StyledTooltip content={tooltipText}>
      <NavLink to="/" aria-label={ariaLabel}>
        <DevMind AILogo width={46} height={30} />
      </NavLink>
    </StyledTooltip>
  );
}
