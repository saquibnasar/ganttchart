import { type configType } from "@/GantChartTest";
import { ChevronDown } from "lucide-react";
import React from "react";
import { GanttSidebarItem } from "./ui/kibo-ui/gantt";

function GanttSidebarItems({
  config,
  setConfig,
  task,
  moduleName,
  year,
  numberOfRows,
  setNumberOfRows,
}: {
  config: configType;
  setConfig: React.Dispatch<React.SetStateAction<configType>>;
  task: configType["data"][0];
  moduleName: string;
  year: string;
  numberOfRows: Array<{
    id: string;
    color: string;
    border: string;
    isChildrenOpen: boolean;
    type: string;
    step: number;
    isBorderAcitve: boolean;
    parentId?: string;
  }>;
  setNumberOfRows: React.Dispatch<
    React.SetStateAction<
      Array<{
        id: string;
        color: string;
        border: string;
        isChildrenOpen: boolean;
        type: string;
        step: number;
        isBorderAcitve: boolean;
        parentId?: string;
      }>
    >
  >;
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
    color: task.color,
    border: task.border,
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
    <div key={task.id}>
      <div
        className={`pl-[1.875rem]  gap-2  flex items-center h-[72px] border-[#D9D9D9] border-b 
          pr-[1.6875rem]
          ${find?.step === 3 ? "pl-[8.125rem]" : "pl-[3.875rem] "}
          `}
        style={{
          borderLeft: `6px solid ${task.border}`,
        }}
      >
        {tasks.step !== 3 && (
          <ChevronDown
            className="h-4 w-4 text-[#E1251B]"
            onClick={() => {
              setNumberOfRows((prevData) =>
                prevData.map((data) =>
                  data.id === task.id
                    ? {
                        ...data,
                        isChildrenOpen: !data.isChildrenOpen,
                      }
                    : data
                )
              );

              setNumberOfRows((prevData) => {
                return prevData.map((data) => {
                  console.log(data);
                  const newData =
                    data.step === task.step + 1 &&
                    data.type === task.type &&
                    data.parentId == task.id
                      ? {
                          ...data,
                          isBorderAcitve: !data.isBorderAcitve,
                        }
                      : data;
                  // console.log(newData);
                  return newData;
                });
              });
            }}
          />
        )}

        <GanttSidebarItem
          key={tasks.id}
          feature={tasks}
          sideDot={false}
          className="text-[#434343]"
          onSelectItem={() => {}}
        />
      </div>

      {find?.isChildrenOpen &&
        task &&
        task.children &&
        task?.children.map((child, childIndex) => (
          <GanttSidebarItems
            config={config}
            setConfig={setConfig}
            task={child}
            moduleName={moduleName}
            year={year}
            numberOfRows={numberOfRows}
            setNumberOfRows={setNumberOfRows}
          />
        ))}
    </div>
  );
}

export default GanttSidebarItems;
