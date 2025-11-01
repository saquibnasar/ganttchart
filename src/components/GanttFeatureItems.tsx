import { type configType, type numberOfRowsType } from "@/GantChartTest";
import { GanttFeatureItem } from "./ui/kibo-ui/gantt";

function GanttFeatureItems({
  task,
  handleMove,
  year,
  numberOfRows,
  setNumberOfRows,
}: {
  config?: configType;
  task: configType["data"][0];
  year: string;
  handleMove: (id: string, startDate: Date, endDate: Date | null) => void;
  numberOfRows: numberOfRowsType[];
  setNumberOfRows: React.Dispatch<React.SetStateAction<numberOfRowsType[]>>;
}) {
  const tasks = {
    id: task.id,
    name: task.name,
    group: {
      id: task.functionCapability?.toLowerCase(),
      name: task.functionCapability,
    },
    startAt: task.dateStart,
    endAt: task.dateEnd,
    status: {
      id: "planned",
      name: "Planned",
      color: task.color,
    },
    step: task?.step,
    type: task?.type,
    children: task.children,

    isChildrenOpen: task.isChildrenOpen,
  };

  const find = numberOfRows.find((row) => row.id === task.id);

  return (
    <>
      <GanttFeatureItem
        key={tasks.id} // ✅ Always unique per item
        {...tasks}
        onMove={handleMove}
        className="z-10"
        borderClassName={task.border}
        backgroundClassName={task.color}
        border={task.border}
      >
        <p
          className={`flex-1 truncate text-xs ${
            task.isMainTask ? "font-bold" : ""
          }`}
        >
          {task.name}
        </p>
      </GanttFeatureItem>
      {find?.isChildrenOpen &&
        task.children &&
        task?.children.map((child, childIndex) => (
          <GanttFeatureItems
            key={`${child.functionCapability?.toLowerCase()}-${child.step}-${
              childIndex + 1
            }`} // ✅ Unique key
            task={child}
            handleMove={handleMove}
            year={year}
            numberOfRows={numberOfRows}
            setNumberOfRows={setNumberOfRows}
          />
        ))}
    </>
  );
}

export default GanttFeatureItems;
