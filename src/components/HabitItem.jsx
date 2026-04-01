import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const priorityTone = {
  Low: "text-sky-500",
  Medium: "text-amber-500",
  High: "text-rose-500",
};

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: habit.name,
    category: habit.category || "Growth",
    priorityLevel: habit.priorityLevel || "Medium",
  });

  const today = new Date().toISOString().split("T")[0];
  const isDoneToday = habit.completedDates.includes(today);
  const streak = getStreak(habit.completedDates);

  const handleSave = () => {
    updateHabit(habit.id, editForm);
    setEditing(false);
  };

  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.05)]">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide">
            <span className="text-indigo-500">{habit.category || "Growth"}</span>
            <span className={priorityTone[habit.priorityLevel] || "text-amber-500"}>
              {habit.priorityLevel || "Medium"}
            </span>
          </div>

          {editing ? (
            <div className="space-y-3">
              <input
                value={editForm.name}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-2xl font-semibold text-slate-900 outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={editForm.category}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none"
                >
                  <option value="Mindset">Mindset</option>
                  <option value="Health">Health</option>
                  <option value="Growth">Growth</option>
                  <option value="Learning">Learning</option>
                  <option value="Fitness">Fitness</option>
                </select>
                <select
                  value={editForm.priorityLevel}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      priorityLevel: e.target.value,
                    }))
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>
          ) : (
            <h3 className="text-xl leading-none font-semibold text-slate-900">
              {habit.name}
            </h3>
          )}
        </div>

        <div className="text-right">
          <p className="text-lg font-semibold text-slate-900">{streak}</p>
          <p className="text-[11px] font-semibold uppercase leading-tight text-slate-400">
            {isDoneToday ? "Done" : "Streak"}
          </p>
        </div>
      </div>

      <div className="mt-5 border-l border-slate-200 pl-4 text-sm text-slate-500">
        {habit.motivation || "Stay consistent and keep your momentum going."}
      </div>

      <div className="mt-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase text-slate-400">Goal</p>
          <p className="text-base font-semibold text-slate-700">
            {habit.dailyGoal || "0"} {habit.unit?.toLowerCase() || "units"}
          </p>
        </div>

        <div className="flex items-center gap-4 text-lg">
          {editing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="text-slate-600 transition hover:text-slate-900"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditForm({
                    name: habit.name,
                    category: habit.category || "Growth",
                    priorityLevel: habit.priorityLevel || "Medium",
                  });
                  setEditing(false);
                }}
                className="text-slate-400 transition hover:text-slate-700"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setEditForm({
                    name: habit.name,
                    category: habit.category || "Growth",
                    priorityLevel: habit.priorityLevel || "Medium",
                  });
                  setEditing(true);
                }}
                className="text-slate-500 transition hover:text-slate-900"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => deleteHabit(habit.id)}
                className="text-slate-500 transition hover:text-rose-500"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => toggleHabit(habit.id)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                  isDoneToday
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-indigo-600 text-white"
                }`}
              >
                {isDoneToday ? "Completed" : "Complete"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HabitItem;
