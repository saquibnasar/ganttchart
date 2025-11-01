import { useEffect, useState } from "react";

interface MilestoneData {
  id: string;
  date: Date;
  label: string;
  color: string;
  border: string;
}

const Milestones = ({
  config,
  className = "",
}: {
  config: any;
  className?: string;
}) => {
  const [milestones, setMilestones] = useState<MilestoneData[]>([]);

  useEffect(() => {
    if (config && config.milestones) {
      const convertedMilestones = config.milestones.map(
        (milestone: any, index: number) => {
          const startDate = new Date(
            parseInt(milestone.groupYear),
            milestone.monthStart - 1,
            1
          );
          return {
            id: milestone.id || `milestone-${index}`,
            date: startDate,
            label: milestone.shortName || milestone.name,
            color: milestone.color || "#22c55e",
            border: milestone.border || "#16a34a",
          };
        }
      );
      setMilestones(convertedMilestones);
    }
  }, [config]);

  const calculatePosition = (date: Date): number => {
    const startYear = 2025;
    const monthsFromStart =
      (date.getFullYear() - startYear) * 12 + date.getMonth();
    const monthWidth = 60;
    return monthsFromStart * monthWidth;
  };

  return (
    <div className={`milestones-container ${className}`}>
      <div className="milestones-header flex items-center h-[40px] border-b border-[#D9D9D9] bg-gray-50 px-4">
        <span className="font-medium text-sm text-gray-700">Milestones</span>
        <span className="text-xs text-gray-500 ml-2">
          ({milestones.length})
        </span>
      </div>

      <div className="milestones-timeline relative h-[72px] border-b border-[#D9D9D9] bg-white overflow-hidden">
        {milestones.map((milestone) => {
          const position = calculatePosition(milestone.date);

          return (
            <div
              key={milestone.id}
              className="milestone absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 cursor-pointer group z-20"
              style={{ left: `${position}px` }}
            >
              <div
                className="milestone-marker w-4 h-4 rotate-45 border-2 shadow-sm transition-all duration-200 group-hover:scale-110"
                style={{
                  backgroundColor: milestone.color,
                  borderColor: milestone.border,
                }}
              />

              <div
                className="milestone-mini-label absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded text-white text-xs font-medium whitespace-nowrap shadow-sm border opacity-90"
                style={{
                  backgroundColor: milestone.color,
                  borderColor: milestone.border,
                  fontSize: "10px",
                }}
              >
                {milestone.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Milestones;
