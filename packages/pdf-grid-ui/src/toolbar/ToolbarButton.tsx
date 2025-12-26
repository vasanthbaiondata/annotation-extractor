import React from "react";

type ToolbarButtonProps = {
  icon: React.ReactNode;
  label: string;
  disabled?: boolean;
  onClick?: () => void;
};

export function ToolbarButton({
  icon,
  label,
  disabled,
  onClick,
}: ToolbarButtonProps) {
  return (
    <button
      className="grid-toolbar-btn"
      disabled={disabled}
      onClick={onClick}
      title={label}
    >
      {icon}
      <span className="grid-toolbar-label">{label}</span>
    </button>
  );
}
