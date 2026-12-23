interface SelectOption {
  id: number;
  title: string;
}

interface SelectFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  value: number | null;
  options: SelectOption[];
  error?: string;
  onChange: (value: number | null) => void;
}

const SelectField = ({
  id,
  name,
  label,
  placeholder,
  value,
  options,
  error,
  onChange,
}: SelectFieldProps) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium"
      >
        {label}
      </label>

      <select
        id={id}
        name={name}
        value={value ?? ""}
        onChange={(e) =>
          onChange(e.target.value ? Number(e.target.value) : null)
        }
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-blue-500 dark:bg-gray-900 ${
          error
            ? "border-red-500"
            : "border-gray-200 dark:border-gray-700"
        }`}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.title}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-2 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};

export default SelectField;