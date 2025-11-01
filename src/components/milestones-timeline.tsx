"use client";

import React, { useState, useEffect } from "react";

interface MilestoneTimelineData {
  id: string;
  date: Date;
  label: string;
  color: string;
  border: string;
  monthStart: number;
  groupYear: string;
}

interface MilestonesTimelineProps {
  config: any;
  className?: string;
  zoom?: number;
  range?: "monthly" | "weekly" | "daily";
  onMilestoneClick?: (milestone: MilestoneTimelineData) => void;
  showTooltips?: boolean;
  timelineStartYear?: number;
  monthWidth?: number;
}

const MilestonesTimeline: React.FC<MilestonesTimelineProps> = ({
  config,
  className = "",
  zoom = 100,
  range = "monthly",
  onMilestoneClick,
  showTooltips = true,
  timelineStartYear = 2025,
  monthWidth = 60,
}) => {
  const [milestones, setMilestones] = useState<MilestoneTimelineData[]>([]);

  // Extract milestones from config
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
            monthStart: milestone.monthStart,
            groupYear: milestone.groupYear,
          };
        }
      );
      setMilestones(
        convertedMilestones.sort((a, b) => a.date.getTime() - b.date.getTime())
      );
    }
  }, [config]);

  // Calculate horizontal position based on timeline
  const calculatePosition = (date: Date): number => {
    const monthsFromStart =
      (date.getFullYear() - timelineStartYear) * 12 + date.getMonth();
    const adjustedMonthWidth = (monthWidth * zoom) / 100;
    return monthsFromStart * adjustedMonthWidth;
  };

  // Format date for display
  const formatDate = (date: Date): string => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Get timeline width for the grid
  const getTimelineWidth = (): number => {
    const totalMonths = 24; // 2 years worth of months
    return totalMonths * ((monthWidth * zoom) / 100);
  };

  return (
    <div className={`milestones-timeline-container relative ${className}`}>
      {/* Timeline Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{ width: `${getTimelineWidth()}px` }}
      >
        {Array.from({ length: 24 }, (_, i) => {
          const position = i * ((monthWidth * zoom) / 100);
          return (
            <div
              key={i}
              className="absolute top-0 bottom-0 w-px bg-gray-300"
              style={{ left: `${position}px` }}
            />
          );
        })}
      </div>

      {/* Milestone Markers */}
      <div className="relative h-full">
        {milestones.map((milestone) => {
          const position = calculatePosition(milestone.date);

          return (
            <div
              key={milestone.id}
              className="milestone-wrapper absolute inset-y-0 flex items-center cursor-pointer group z-20"
              style={{ left: `${position}px`, transform: "translateX(-50%)" }}
              onClick={() => onMilestoneClick?.(milestone)}
            >
              {/* Vertical Line */}
              <div
                className="milestone-line absolute inset-y-0 w-0.5 opacity-60 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: milestone.border }}
              />

              {/* Diamond Marker */}
              <div
                className="milestone-marker relative w-4 h-4 rotate-45 border-2 shadow-lg 
                         transition-all duration-200 group-hover:scale-125 group-hover:shadow-xl z-30"
                style={{
                  backgroundColor: milestone.color,
                  borderColor: milestone.border,
                }}
              />

              {/* Top Label */}
              <div
                className="milestone-label absolute -top-12 left-1/2 transform -translate-x-1/2 
                         px-2 py-1 rounded text-white text-xs font-semibold whitespace-nowrap
                         shadow-md border z-40"
                style={{
                  backgroundColor: milestone.color,
                  borderColor: milestone.border,
                  fontSize: "10px",
                }}
              >
                {milestone.label}
              </div>

              {/* Tooltip on Hover */}
              {showTooltips && (
                <div
                  className="milestone-tooltip absolute top-8 left-1/2 transform -translate-x-1/2 
                           px-3 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-xl
                           opacity-0 group-hover:opacity-100 transition-opacity duration-200
                           pointer-events-none z-50 whitespace-nowrap"
                >
                  <div className="font-semibold">{milestone.label}</div>
                  <div className="text-gray-300 mt-1">
                    {formatDate(milestone.date)}
                  </div>

                  {/* Tooltip Arrow */}
                  <div
                    className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 
                                bg-gray-900 rotate-45"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Timeline Labels (Years) */}
      <div className="timeline-years absolute bottom-0 left-0 right-0 h-6 border-t border-gray-200 bg-gray-50">
        {Array.from({ length: 3 }, (_, yearIndex) => {
          const year = timelineStartYear + yearIndex;
          const position = yearIndex * 12 * ((monthWidth * zoom) / 100);

          return (
            <div
              key={year}
              className="absolute top-1 text-xs font-medium text-gray-600"
              style={{ left: `${position + 10}px` }}
            >
              {year}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MilestonesTimeline;
