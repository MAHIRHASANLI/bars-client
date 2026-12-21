
interface FormFieldProps {
  label: string;
  name: string;
  desc?: string;
  type?: string;
  value: string | number;
  placeholder?: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FormField = ({
  label,
  name,
  desc,
  type = "text",
  value,
  placeholder,
  error,
  onChange,
}: FormFieldProps) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="text-sm font-medium text-gray-600 dark:text-gray-300"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        aria-invalid={!!error}
        className={`h-12 w-full rounded-xl border bg-white px-3 text-sm text-gray-800 outline-none focus:border-(--logo-color) dark:bg-white/3 dark:text-white ${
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
};

export default FormField;
