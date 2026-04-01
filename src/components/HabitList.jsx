import { useHabit } from "../context/HabitContext";
import HabitItem from "./HabitItem";

const HabitList = () => {
  const { habits, showAll } = useHabit();
  const today = new Date().toISOString().split("T")[0];

  const completedToday = habits.filter((h) =>
    h.completedDates.includes(today),
  ).length;

  const progressPercent =
    habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  const topCategory =
    habits.length > 0
      ? habits.reduce((acc, habit) => {
          const key = habit.category || "Health";
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }, {})
      : {};

  const focus =
    habits.length > 0
      ? Object.keys(topCategory).reduce((a, b) =>
          topCategory[a] > topCategory[b] ? a : b,
        )
      : "Health";

  const highPriorityCount = habits.filter(
    (habit) => habit.priorityLevel === "High",
  ).length;

  const visibleHabits = showAll ? habits : habits.slice(0, 3);

  return (
    <div className="mx-auto mt-6 max-w-[28rem] px-4 pb-20">
      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Daily Progress
            </p>
            <h3 className="mt-1 text-[2rem] leading-none font-semibold text-slate-900">
              Keep going
            </h3>
          </div>
          <p className="pt-4 text-lg font-medium text-slate-500">
            {completedToday} / {habits.length}
          </p>
        </div>

        <div className="mt-5 h-2 rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-400">Focus</p>
            <p className="mt-1 text-lg font-semibold text-slate-700">{focus}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-400">Priority</p>
            <p className="mt-1 text-lg font-semibold text-slate-700">
              {highPriorityCount} High Tasks
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Your Routine
        </p>
        <div className="space-y-3">
          {visibleHabits.length > 0 ? (
            visibleHabits.map((habit) => (
              <HabitItem key={habit.id} habit={habit} />
            ))
          ) : (
            <div className="rounded-[1.75rem] border border-dashed border-slate-200 bg-white p-6 text-sm text-slate-500">
              Create your first habit from the right panel.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HabitList;
