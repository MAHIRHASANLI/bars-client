interface CheckboxOption<T extends string | number> {
  id: T;
  title: string;
}

interface CheckboxGroupProps<T extends string | number> {
  options: CheckboxOption<T>[];
  selectedIds: T[];
  error?: string;
  onChange: (selectedIds: T[]) => void;
}

const CheckboxGroup = <T extends string | number>({
  options,
  selectedIds,
  error,
  onChange,
}: CheckboxGroupProps<T>) => {
  const handleChange = (id: T, checked: boolean) => {
    const updatedIds = checked
      ? [...selectedIds, id]
      : selectedIds.filter((item) => item !== id);

    onChange(updatedIds);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.id}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${
              error
                ? "border-red-300 dark:border-red-500/40"
                : "border-gray-200 dark:border-gray-700"
            }`}
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(option.id)}
              onChange={(e) => handleChange(option.id, e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />

            <span className="text-sm font-medium">{option.title}</span>
          </label>
        ))}
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default CheckboxGroup;