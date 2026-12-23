interface CheckboxOption {
  id: number;
  title: string;
}

interface CheckboxGroupProps {
  options: CheckboxOption[];
  selectedIds: number[];
  onChange: (selectedIds: number[]) => void;
}

const CheckboxGroup = ({
  options,
  selectedIds,
  onChange,
}: CheckboxGroupProps) => {
  const handleChange = (id: number, checked: boolean) => {
    const updatedIds = checked
      ? [...selectedIds, id]
      : selectedIds.filter((item) => item !== id);

    onChange(updatedIds);
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option) => (
        <label
          key={option.id}
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 dark:border-gray-700"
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
  );
};

export default CheckboxGroup;