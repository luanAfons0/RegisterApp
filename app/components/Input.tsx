import { ChangeEvent } from "react";

type InputProps = {
  id: string;
  label: string;
  value: string | number;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  type?: "text" | "number";
  readonly?: boolean;
};

export default function Input({
  id,
  value,
  label,
  onChange = () => {},
  type = "text",
  readonly = false,
}: InputProps) {
  return (
    <div className="flex flex-col">
      <label className="mt-4 mb-2" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        readOnly={readonly}
        className={`border border-purple-500 rounded-lg focus:outline-none bg-gray-100
          px-4 py-2 ${readonly ? "" : "focus:bg-white"}
          `}
        type={type}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
