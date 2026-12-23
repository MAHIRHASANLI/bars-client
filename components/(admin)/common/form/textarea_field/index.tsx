
import { ChangeHandler } from "../use_entity_form";

type Props = {
  label: string;
  name: string;
  value: string;
  onChange: ChangeHandler;
  placeholder?: string;
  desc?: string;
  error?: string;
  rows?: number;
  maxLength?: number;
};

export default function TextareaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  desc,
  error,
  rows = 4,
  maxLength,
}: Props) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="text-sm font-medium text-gray-600 dark:text-gray-300"
      >
        {label}
      </label>

      <textarea
        id={name}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={!!error}
        className={`w-full resize-none rounded-xl border bg-white p-3 text-sm text-gray-800 outline-none focus:border-(--logo-color) dark:bg-white/3 dark:text-white ${
          error
            ? "border-red-500 dark:border-red-500"
            : "border-gray-200 dark:border-gray-800"
        }`}
      />

      {error ? (
        <p className="text-xs text-red-500">{error}</p>
      ) : desc ? (
        <p className="text-xs text-gray-400">{desc}</p>
      ) : null}
    </div>
  );
}
