"use client";

import {
  GanttCreateMarkerTrigger,
  GanttFeatureItem,
  GanttFeatureItemMileStones,
  GanttFeatureList,
  GanttFeatureListGroup,
  GanttHeader,
  GanttProvider,
  GanttSidebar,
  GanttSidebarGroup,
  GanttSidebarItem,
  GanttTimeline,
} from "@/components/ui/kibo-ui/gantt";
import { ChevronDown } from "lucide-react";
import { useState, useEffect, useContext, createContext } from "react";
import GanttSidebarItems from "./components/GanttSidebarItems";
import GanttFeatureItems from "./components/GanttFeatureItems";
import { cn } from "./lib/utils";

interface GanttFeatureItem {
  id: string;
  name: string;
  group: {
    id: string;
    name: string;
  };
  startAt: Date;
  endAt: Date;
  status: {
    id: string;
    name: string;
    color: string;
  };
  step: number;
  type: string;
  children?: Array<phaseType>;
  isChildrenOpen: boolean;
  year: number;
  isMainTask?: boolean;
  groupYear?: string;
}
interface tasksType {
  id: string;
  name: string;
  group: {
    id: string;
    name: string;
  };
  startAt: Date;
  endAt: Date;
  status: {
    id: string;
    name: string;
    color: string;
  };
  step: number;
  type: string;
  children?: Array<phaseType>;
  isChildrenOpen: boolean;
  year: number;
  isMainTask?: boolean;
  groupYear: string;
  color: string;
  border: string;
}
const convertConfigToTasks = (config: configType): tasksType[] => {
  const tasks: tasksType[] = [];
  config.data.forEach((phase) => {
    tasks.push({
      id: phase.id,
      name: phase.name,
      group: {
        id: phase.functionCapability.toLowerCase(),
        name: phase.functionCapability,
      },
      startAt: phase.dateStart,
      endAt: phase.dateEnd,
      status: {
        id: "planned",
        name: "Planned",
        color: phase.color,
      },
      isMainTask: phase.isMainTask || phase.step === 1,
      step: phase.step,
      type: phase.type,
      children: phase.children,
      year: phase.year,
      groupYear: phase.groupYear,
      color: phase.color,
      border: phase.border,

      isChildrenOpen: phase.isChildrenOpen, // ENSURES PROPAGATION
    });
  });
  return tasks;
};

export type numberOfRowsType = {
  id: string;
  color: string;
  border: string;
  isChildrenOpen: boolean;
  type: string;
  step: number;
  isBorderAcitve: boolean;
  parentId?: string;
};

const NumberOfrowsContext = createContext<numberOfRowsType[] | undefined>(
  undefined
);

export const UseNumberOfRows = () => {
  const context = useContext(NumberOfrowsContext);
  if (!context)
    throw new Error("useTableData must be used within TableDataProvider");
  return context;
};

interface phaseType {
  id: string;
  type: string;
  name: string;
  isChildrenOpen: boolean;
  step: number;
  color: string;
  border: string;
  functionCapability: string;
  year: number;
  isMainTask?: boolean;
  children?: Array<phaseType>;
  groupYear: string;
  parentId?: string;
  dateStart: Date;
  dateEnd: Date;
}
interface MilestonesChildType {
  id: string;
  type: string;
  name: string;
  groupYear: string;
  dateStart: Date;
  dateEnd: Date;
}
export interface configType {
  totalYears: number;
  maxSteps: number;
  milestones: {
    id: string;
    type: string;
    name: string;
    color: string;
    border: string;
    groupYear: string;
    children: MilestonesChildType[];
  };
  data: Array<phaseType>;
}
const groupByModule = (features: tasksType[]) =>
  features.reduce<Record<string, tasksType[]>>((acc, feat) => {
    const key = feat.group.name;
    (acc[key] = acc[key] || []).push(feat);
    return acc;
  }, {});

const Example = () => {
  const [config, setConfig] = useState<configType>({
    totalYears: 1,
    maxSteps: 4,

    milestones: {
      id: "ind-app",
      type: "Milestone",
      name: "Milestone",
      color: "rgba(138, 150, 158, 0.06)",
      border: "#8A969E",
      groupYear: "2025",
      children: [
        {
          id: "dev-candidate",
          type: "cmc",
          name: "Development Candidate",
          groupYear: "2025",
          dateStart: new Date(2025, 0, 1),
          dateEnd: new Date(2025, 3, 2),
        },
        {
          id: "tox",
          type: "Tox",
          name: "FTD",
          groupYear: "2025",
          dateStart: new Date(2025, 3, 15),
          dateEnd: new Date(2025, 8, 2),
        },
      ],
    },
    data: [
      {
        id: "1",
        type: "Phase",
        dateStart: new Date(2025, 0, 15),
        dateEnd: new Date(2025, 3, 8),
        name: "Toxicology",
        isChildrenOpen: false,
        step: 1,
        color: "rgba(151, 13, 107, 0.06)",
        border: "#970D6B",
        functionCapability: "Toxicology",
        year: 1,
        isMainTask: true,
        groupYear: "2025",

        children: [
          {
            id: "2",
            type: "Phase",
            name: "Tox Regulatory Type in Meeting",
            step: 2,
            color: "rgba(151, 13, 107, 0.06)",
            border: "#970D6B",
            functionCapability: "Toxicology",
            year: 1,
            isChildrenOpen: false,
            parentId: "1",
            groupYear: "2025",
            dateStart: new Date(2025, 0, 1),
            dateEnd: new Date(2025, 6, 2),

            children: [
              {
                id: "3",
                type: "Phase",
                name: "Data Delivery by Paradox",
                step: 3,
                color: "rgba(151, 13, 107, 0.06)",
                border: "#970D6B",
                functionCapability: "Toxicology",
                year: 1,
                isChildrenOpen: false,
                parentId: "2",
                groupYear: "2025",
                dateStart: new Date(2025, 1, 1),
                dateEnd: new Date(2025, 3, 2),
              },
              {
                id: "43",
                type: "Phase",
                name: "Draft 2 MR/BD",
                step: 3,
                color: "rgba(151, 13, 107, 0.06)",
                border: "#970D6B",
                functionCapability: "Toxicology",
                year: 1,
                isChildrenOpen: false,
                parentId: "2",
                groupYear: "2025",
                dateStart: new Date(2025, 1, 1),
                dateEnd: new Date(2025, 4, 2),
              },
            ],
          },
          {
            id: "4",
            type: "Phase",
            name: "Tox Regulatory Type in Meeting",
            step: 2,
            color: "rgba(151, 13, 107, 0.06)",
            border: "#970D6B",
            functionCapability: "Toxicology",
            year: 1,
            isChildrenOpen: false,
            parentId: "1",
            groupYear: "2025",
            dateStart: new Date(2025, 2, 1),
            dateEnd: new Date(2025, 3, 2),
            children: [
              {
                id: "6",
                type: "Phase",
                name: "Meeting or WRO",
                step: 3,
                color: "rgba(151, 13, 107, 0.06)",
                border: "#970D6B",
                functionCapability: "Toxicology",
                year: 1,
                isChildrenOpen: false,
                parentId: "4",
                groupYear: "2025",
                dateStart: new Date(2025, 0, 1),
                dateEnd: new Date(2025, 3, 2),
              },
              {
                id: "432",
                type: "Phase",
                name: "Publish",
                step: 3,
                color: "rgba(151, 13, 107, 0.06)",
                border: "#970D6B",
                functionCapability: "Toxicology",
                year: 1,
                isChildrenOpen: false,
                parentId: "4",
                groupYear: "2025",
                dateStart: new Date(2025, 2, 1),
                dateEnd: new Date(2025, 3, 2),
              },
            ],
          },
        ],
      },
      {
        id: "13",
        type: "second",
        name: "Medical Writing",
        isChildrenOpen: false,
        step: 1,
        color: "rgba(0, 114, 158, 0.06)",
        border: "#00729E",
        functionCapability: "second",
        year: 1,
        isMainTask: true,
        groupYear: "2025",
        dateStart: new Date(2025, 0, 1),
        dateEnd: new Date(2025, 3, 2),
        children: [
          {
            id: "14",
            type: "second",
            name: "Draft Tox Rep",
            step: 2,
            color: "rgba(0, 114, 158, 0.06)",
            border: "#00729E",
            functionCapability: "second",
            year: 1,
            isChildrenOpen: false,
            groupYear: "2025",
            dateStart: new Date(2025, 4, 1),
            dateEnd: new Date(2025, 5, 2),
            parentId: "13",
            children: [
              {
                id: "15",
                type: "second",
                name: "Tox Bullet Pts",
                step: 3,
                color: "rgba(0, 114, 158, 0.06)",
                border: "#00729E",
                functionCapability: "second",
                year: 1,
                parentId: "14",
                isChildrenOpen: false,
                groupYear: "2025",
                dateStart: new Date(2025, 2, 1),
                dateEnd: new Date(2025, 4, 2),
              },
            ],
          },
        ],
      },
    ],
  });

  const milestones = {
    id: "ind-app",
    type: "Milestone",
    monthStart: 6,
    name: "Milestone",
    color: "rgba(138, 150, 158, 0.06)",
    border: "rgba(138, 150, 158, 0.06)",
    groupYear: "2025",
    children: [
      {
        id: "dev-candidate",
        type: "cmc",
        name: "Development Candidate",
        monthStart: 5, // May 2025
        shortName: "Dev Candidate",
        groupYear: "2025",
        duration: 2,
      },
      {
        id: "tox",
        type: "Tox",
        name: "FTD",
        duration: 2,
        monthStart: 8, // Aug 2025
        shortName: "FTD",
        groupYear: "2025",
      },
    ],
  };

  const [numberOfRows, setNumberOfRows] = useState<numberOfRowsType[]>([]);

  const [features, setFeatures] = useState(convertConfigToTasks(config));

  useEffect(() => {
    setFeatures(convertConfigToTasks(config));
  }, [config]);

  const grouped = groupByModule(features);

  const handleMove = (id: string, startDate: Date, endDate: Date | null) => {
    if (!endDate) return;
    setFeatures((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, startAt: startDate, endAt: endDate } : f
      )
    );
  };

  useEffect(() => {
    const numberOfRows = () => {
      const newArray: numberOfRowsType[] = [
        {
          id: "ind-app",
          type: "Milestone",
          color: "rgba(138, 150, 158, 0.06)",
          border: "#16a34a",
          isChildrenOpen: true,
          step: 1,
          isBorderAcitve: true,
        },
      ];
      config.data.forEach((phaseOne) => {
        newArray.push({
          id: phaseOne.id,
          color: phaseOne.color,
          border: phaseOne.border,
          isChildrenOpen: phaseOne.isChildrenOpen,
          step: phaseOne.step,
          type: phaseOne.type,
          isBorderAcitve: true,
          parentId: phaseOne.parentId,
        });
        if (phaseOne.children)
          phaseOne.children.forEach((phasetwo) => {
            console.log(phasetwo);
            newArray.push({
              id: phasetwo.id,
              color: phasetwo.color,
              border: phasetwo.border,
              isChildrenOpen: phasetwo.isChildrenOpen,
              step: phasetwo.step,
              type: phasetwo.type,
              isBorderAcitve: false,
              parentId: phasetwo.parentId,
            });
            if (phasetwo.children)
              phasetwo.children.forEach((phasethree) => {
                newArray.push({
                  id: phasethree.id,
                  color: phasethree.color,
                  border: phasethree.border,
                  isChildrenOpen: phasethree.isChildrenOpen,
                  step: phasethree.step,
                  type: phasethree.type,
                  isBorderAcitve: false,
                  parentId: phasethree.parentId,
                });
              });
          });
      });
      setNumberOfRows(newArray);
    };
    numberOfRows();
  }, []);

  return (
    <NumberOfrowsContext.Provider value={numberOfRows}>
      <GanttProvider className="border h-screen" range="monthly" zoom={100}>
        <GanttSidebar>
          <div
            className="pl-[1.875rem] flex items-center h-[84px] border-[#D9D9D9] border-b  pr-[1.6875rem]"
            style={{
              borderLeft: `6px solid ${config.milestones.border}`,
            }}
          >
            <GanttSidebarItem
              feature={{
                id: config.milestones.id,
                name: config.milestones.name,
                border: config.milestones.border,

                status: {
                  id: "planned",
                  name: "Planned",
                  color: config.milestones.color,
                },
                startAt: new Date(2025, 0, 1),
                endAt: new Date(2025, 3, 2),
              }}
              sideDot={false}
              onSelectItem={() => {}}
            />
          </div>
          {Object.entries(grouped).map(([moduleName, tasks]) => (
            <GanttSidebarGroup key={moduleName} name={moduleName}>
              {tasks.map((task: tasksType) => {
                const find = numberOfRows.find((row) => row.id === task.id);
                return (
                  <>
                    <div
                      key={task.id}
                      className="pl-[1.875rem]  pr-[1.6875rem]  gap-2  flex items-center h-[72px] border-[#D9D9D9] border-b"
                      style={{
                        borderLeft: `6px solid ${task.border}`,
                      }}
                    >
                      {task.step !== 3 && (
                        <ChevronDown
                          className="h-4 w-4i text-[#E1251B]"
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
                                return data.step === task.step + 1 &&
                                  data.type === task.type
                                  ? {
                                      ...data,
                                      isBorderAcitve: !data.isBorderAcitve,
                                    }
                                  : data;
                              });
                            });
                          }}
                        />
                      )}
                      <GanttSidebarItem
                        key={task.id}
                        feature={task}
                        onSelectItem={() => {}}
                      />
                    </div>

                    {find?.isChildrenOpen &&
                      task.children &&
                      task.children.map((child) => (
                        <GanttSidebarItems
                          config={config}
                          setConfig={setConfig}
                          task={child}
                          moduleName={moduleName}
                          year={task.groupYear || "1900"}
                          numberOfRows={numberOfRows}
                          setNumberOfRows={setNumberOfRows}
                        />
                      ))}
                  </>
                );
              })}
            </GanttSidebarGroup>
          ))}
        </GanttSidebar>

        <GanttTimeline>
          <GanttHeader />
          <GanttFeatureList>
            <GanttFeatureListGroup>
              <div
                className={cn(
                  "relative flex w-max min-w-full mt-[21px] mb-[32px] "
                )}
                style={{ height: "var(--gantt-row-height)" }}
              >
                {config.milestones.children.map((milestone) => {
                  const tasks = {
                    id: milestone.id,
                    name: milestone.name,
                    startAt: milestone.dateStart,
                    endAt: milestone.dateEnd,
                    status: {
                      color: milestones.color,
                    },
                    type: milestone?.type,
                  };
                  return (
                    <GanttFeatureItemMileStones
                      {...tasks}
                      className="z-10"
                      backgroundClassName={config.milestones.color}
                      borderClassName={config.milestones.border}
                      border={config.milestones.border}
                    />
                  );
                })}
              </div>
            </GanttFeatureListGroup>
            {Object.entries(grouped).map(([moduleName, tasks], index) => (
              <GanttFeatureListGroup
                key={moduleName}
                className={index === 0 ? "mt-9.5" : "mt-[32px]"}
              >
                {tasks.map((task: tasksType) => {
                  const find = numberOfRows.find((row) => row.id === task.id);
                  return (
                    <div key={task.id}>
                      <GanttFeatureItem
                        key={task.id}
                        {...task}
                        className="z-10 "
                        backgroundClassName={task.color}
                        borderClassName={task.border}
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
                        task &&
                        task.children &&
                        task.children.map((child, childIndex) => (
                          <GanttFeatureItems
                            key={`${task.group.name?.toLowerCase()}-${
                              task.step
                            }-${childIndex + 1}`}
                            task={child}
                            handleMove={handleMove}
                            year={task.groupYear}
                            numberOfRows={numberOfRows}
                            setNumberOfRows={setNumberOfRows}
                          />
                        ))}
                    </div>
                  );
                })}
              </GanttFeatureListGroup>
            ))}
          </GanttFeatureList>

          <GanttCreateMarkerTrigger onCreateMarker={() => {}} />
        </GanttTimeline>
      </GanttProvider>
    </NumberOfrowsContext.Provider>
  );
};

export default Example;
