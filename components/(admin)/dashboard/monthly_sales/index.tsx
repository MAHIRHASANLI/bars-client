import { HiEllipsisHorizontal } from "react-icons/hi2";

const sales = [
  { month: "Jan", value: 2.3 }, { month: "Feb", value: 3.1 }, { month: "Mar", value: 2.7 },
  { month: "Apr", value: 3.9 }, { month: "May", value: 2.1 }, { month: "Jun", value: 1.7 },
  { month: "Jul", value: 2.6 }, { month: "Aug", value: 2.7 }, { month: "Sep", value: 1.5 },
  { month: "Oct", value: 0.8 }, { month: "Nov", value: 1.8 }, { month: "Dec", value: 1.2 },
];

// Qrafikin yuxarı həddi: ən böyük dəyərdən bir az çox
const max = Math.max(...sales.map((s) => s.value)) * 1.08;

const BAR_DURATION = 700; // ms, sütunun qalxma müddəti
const BAR_STAGGER = 80; // ms, sütunlar arası gecikmə

const MonthlySalesComponent = () => {
  return (
    <div className="mt-6 rounded-2xl border border-[#e4e7ec] bg-white px-6 pb-12 pt-8 transition-shadow duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-white/5">
      {/* Animasiya keyframe-ləri */}
      <style>{`
        @keyframes sales-bar-grow {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes sales-label-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sales-bar-fill,
          .sales-bar-label {
            animation: none !important;
          }
        }
      `}</style>

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#1d2939] dark:text-white">
          Aylıq satışlar
        </h3>
        <button
          type="button"
          aria-label="More options"
          className="rounded-lg p-1 text-[#344054] transition-colors duration-200 hover:bg-[#f2f4f7] hover:text-[#1d2939] dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
        >
          <HiEllipsisHorizontal size={24} />
        </button>
      </div>

      <div className="mt-8 overflow-x-auto">
        <div className="min-w-140 pt-5">
          {/* Sütunlar və arxa xətlər */}
          <div className="relative h-33">
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((line) => (
                <div
                  key={line}
                  className="border-t border-[#f2f4f7] dark:border-gray-800"
                />
              ))}
            </div>

            {/* group/chart: hover olunanda digər sütunları soldurmaq üçün */}
            <div className="group/chart relative flex h-full">
              {sales.map(({ month, value }, index) => {
                const delay = index * BAR_STAGGER;

                return (
                  <div
                    key={month}
                    className="group/bar flex h-full flex-1 cursor-pointer flex-col items-center justify-end transition-opacity duration-300 group-hover/chart:opacity-40 hover:opacity-100!"
                  >
                    {/* Xarici qat: hündürlük + hover ilə enlənmə */}
                    <div
                      className="relative w-5 origin-bottom transition-transform duration-300 ease-out group-hover/bar:scale-x-125"
                      style={{ height: `${(value / max) * 100}%` }}
                    >
                      {/* Daxili qat: rəng + 0-dan qalxma animasiyası */}
                      <div
                        className="sales-bar-fill absolute inset-0 origin-bottom rounded-[10px] bg-linear-to-b from-[#7592ff] to-[#465fff] transition-shadow duration-300 group-hover/bar:from-[#8ba3ff] group-hover/bar:to-[#3a50e6] group-hover/bar:shadow-lg group-hover/bar:shadow-[#465fff]/40"
                        style={{
                          animation: `sales-bar-grow ${BAR_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms both`,
                        }}
                      />

                      {/* Dəyər yazısı: sütun qalxmağa yaxınlaşanda görünür */}
                      <div className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2">
                        <span
                          className="sales-bar-label block whitespace-nowrap text-xs text-[#344054] transition-colors duration-300 group-hover/bar:font-semibold group-hover/bar:text-[#465fff] dark:text-gray-300 dark:group-hover/bar:text-[#8ba3ff]"
                          style={{
                            animation: `sales-label-in 400ms ease-out ${
                              delay + BAR_DURATION - 200
                            }ms both`,
                          }}
                        >
                          {value}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex">
            {sales.map(({ month }) => (
              <span
                key={month}
                className="flex-1 text-center text-xs text-[#344054] dark:text-gray-300"
              >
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