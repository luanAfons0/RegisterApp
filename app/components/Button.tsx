import { ReactNode } from "react";

type ButtonProps = {
  children: Array<ReactNode> | ReactNode;
  onClick?: () => void;
  color?: "gray" | "green" | "blue";
  className?: string;
};

export default function Button({
  children,
  color = "blue",
  className = "",
  onClick = () => {},
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        bg-linear-to-r from-${color}-400 to-${color}-700 text-white
        px-4 py-2 rounded-md ${className}`}
    >
      {children}
    </button>
  );
}
