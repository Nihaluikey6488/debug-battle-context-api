import { useForm } from "react-hook-form";
import { useHabit } from "../context/HabitContext";

const today = new Date().toISOString().split("T")[0];

const HabitForm = () => {
  const { addHabit } = useHabit();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      dailyGoal: "30",
      unit: "Minutes",
      startDate: today,
      category: "Mindset",
      priorityLevel: "Medium",
    },
  });

  const onCommit = (values) => {
    const payload = {
      ...values,
      completedDates: [],
    };

    addHabit(payload);
    reset({
      dailyGoal: "30",
      unit: "Minutes",
      startDate: today,
      category: "Mindset",
      priorityLevel: "Medium",
      name: "",
      motivation: "",
    });
  };

  return (
    <form onSubmit={handleSubmit(onCommit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="habit-name" className="block text-sm font-medium text-slate-700">
          Habit Name
        </label>
        <input
          id="habit-name"
          type="text"
          placeholder="e.g. Morning Exercise"
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500"
          {...register("name")}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <label
            htmlFor="habit-daily-goal"
            className="block text-sm font-medium text-slate-700"
          >
            Daily Goal
          </label>
          <input
            id="habit-daily-goal"
            type="number"
            placeholder="30"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500"
            {...register("dailyGoal")}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="habit-unit" className="block text-sm font-medium text-slate-700">
            Unit
          </label>
          <select
            id="habit-unit"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500"
            {...register("unit")}
          >
            <option value="Minutes">Minutes</option>
            <option value="Pages">Pages</option>
            <option value="Km">Km</option>
            <option value="Sessions">Sessions</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <label
            htmlFor="habit-start-date"
            className="block text-sm font-medium text-slate-700"
          >
            Start Date
          </label>
          <input
            id="habit-start-date"
            type="date"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500"
            {...register("startDate")}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="habit-category"
            className="block text-sm font-medium text-slate-700"
          >
            Category
          </label>
          <select
            id="habit-category"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500"
            {...register("category")}
          >
            <option value="Mindset">Mindset</option>
            <option value="Health">Health</option>
            <option value="Growth">Growth</option>
            <option value="Learning">Learning</option>
            <option value="Fitness">Fitness</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="habit-motivation"
          className="block text-sm font-medium text-slate-700"
        >
          Motivation
        </label>
        <textarea
          id="habit-motivation"
          placeholder="Why is this important to you?"
          rows="3"
          className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500"
          {...register("motivation")}
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium text-slate-700">Priority Level</p>
        <div className="flex items-center gap-8 text-sm text-slate-600">
          <label className="flex items-center gap-2">
            <input type="radio" value="Low" {...register("priorityLevel")} />
            <span>Low</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" value="Medium" {...register("priorityLevel")} />
            <span>Medium</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" value="High" {...register("priorityLevel")} />
            <span>High</span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.28)] transition hover:bg-indigo-700"
      >
        Create Habit
      </button>
    </form>
  );
};

export default HabitForm;
