import { HiEllipsisHorizontal } from "react-icons/hi2";

const sales = [
  { month: "Jan", value: 2.3 }, { month: "Feb", value: 3.1 }, { month: "Mar", value: 2.7 },
  { month: "Apr", value: 3.9 }, { month: "May", value: 2.1 }, { month: "Jun", value: 1.7 },
  { month: "Jul", value: 2.6 }, { month: "Aug", value: 2.7 }, { month: "Sep", value: 1.5 },
  { month: "Oct", value: 0.8 }, { month: "Nov", value: 1.8 }, { month: "Dec", value: 1.2 },
];

// Qrafikin yuxarı həddi: ən böyük dəyərdən bir az çox
const max = Math.max(...sales.map((s) => s.value)) * 1.08;

const MonthlySalesComponent = () => {
  return (
    <div className="rounded-2xl border border-[#e4e7ec] bg-white px-6 pb-12 pt-8 dark:border-gray-800 dark:bg-white/5 mt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#1d2939] dark:text-white">Aylıq satışlar</h3>
        <button type="button" aria-label="More options" className="text-[#344054] dark:text-gray-400">
          <HiEllipsisHorizontal size={24} />
        </button>
      </div>

      <div className="mt-8 overflow-x-auto">
        <div className="min-w-140 pt-5">
          {/* Sütunlar və arxa xətlər */}
          <div className="relative h-33">
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((line) => (
                <div key={line} className="border-t border-[#f2f4f7] dark:border-gray-800" />
              ))}
            </div>

            <div className="relative flex h-full">
              {sales.map(({ month, value }) => (
                <div key={month} className="flex h-full flex-1 flex-col items-center justify-end">
                  <div
                    className="relative w-5 rounded-[10px] bg-linear-to-b from-[#7592ff] to-[#465fff]"
                    style={{ height: `${(value / max) * 100}%` }}
                  >
                    <span className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 text-xs text-[#344054] dark:text-gray-300">
                      {value}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex">
            {sales.map(({ month }) => (
              <span key={month} className="flex-1 text-center text-xs text-[#344054] dark:text-gray-300">
                {month}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlySalesComponent;
