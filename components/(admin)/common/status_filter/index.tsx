export type StatusFilter = "all" | "active" | "passive";

export type StatusFilterLabels = Record<StatusFilter, string>;

const defaultLabels: StatusFilterLabels = {
  all: "Hamısı",
  active: "Aktiv",
  passive: "Passiv",
};

type Props = {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
  labels?: Partial<StatusFilterLabels>;
};

const keys: StatusFilter[] = ["all", "active", "passive"];

const StatusFilterComponent = ({ value, onChange, labels }: Props) => {
  const text = { ...defaultLabels, ...labels };

  return (
    <div className="flex w-fit rounded-xl border border-gray-200 p-1 dark:border-gray-800">
      {keys.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
            value === key
              ? "bg-[#ecf3ff] text-(--logo-color) dark:bg-gray-800"
              : "text-gray-500 hover:text-(--logo-color) dark:text-gray-400"
          }`}
        >
          {text[key]}
        </button>
      ))}
    </div>
  );
};

export default StatusFilterComponent;