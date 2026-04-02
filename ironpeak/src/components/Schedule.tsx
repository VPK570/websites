const schedule = [
  {
    time: "06:00 AM",
    monday: { class: "HIIT Blast", coach: "Coach Arjun" },
    tuesday: { class: "Power Yoga", coach: "Coach Divya" },
    wednesday: { class: "HIIT Blast", coach: "Coach Arjun" },
    thursday: { class: "Strength 101", coach: "Coach Priya" },
    friday: { class: "Mobility Flow", coach: "Coach Divya" },
  },
  {
    time: "08:00 AM",
    monday: { class: "Deadlift Lab", coach: "Coach Karthik" },
    tuesday: { class: "Core Shred", coach: "Coach Arjun" },
    wednesday: { class: "Olympic Lifts", coach: "Coach Karthik" },
    thursday: { class: "Cardio Kick", coach: "Coach Priya" },
    friday: { class: "Endurance Run", coach: "Coach Arjun" },
  },
  {
    time: "05:00 PM",
    monday: { class: "Functional Fit", coach: "Coach Priya" },
    tuesday: { class: "Powerlifting", coach: "Coach Karthik" },
    wednesday: { class: "Functional Fit", coach: "Coach Priya" },
    thursday: { class: "HIIT Burn", coach: "Coach Arjun" },
    friday: { class: "Strength Upper", coach: "Coach Priya" },
  },
  {
    time: "07:30 PM",
    monday: { class: "Advanced HIIT", coach: "Coach Arjun" },
    tuesday: { class: "Yoga Calm", coach: "Coach Divya" },
    wednesday: { class: "Heavy Iron", coach: "Coach Karthik" },
    thursday: { class: "Advanced HIIT", coach: "Coach Arjun" },
    friday: { class: "Team Challenge", coach: "All Coaches" },
  },
];

export default function Schedule() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-headline text-5xl font-black uppercase tracking-tighter">
              Weekly Schedule
            </h2>
            <p className="mt-2 text-on-surface-variant">
              Find your slot and dominate the day.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="bg-surface-container-high px-4 py-2 font-label text-xs uppercase tracking-widest transition-all hover:bg-primary hover:text-on-primary">
              Download PDF
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-surface-container-highest">
                <th className="border-r border-white/5 p-6 text-left font-headline font-bold uppercase tracking-widest text-primary">
                  Time Slot
                </th>
                <th className="p-6 text-left font-headline font-bold uppercase tracking-widest">
                  Monday
                </th>
                <th className="p-6 text-left font-headline font-bold uppercase tracking-widest">
                  Tuesday
                </th>
                <th className="p-6 text-left font-headline font-bold uppercase tracking-widest">
                  Wednesday
                </th>
                <th className="p-6 text-left font-headline font-bold uppercase tracking-widest">
                  Thursday
                </th>
                <th className="p-6 text-left font-headline font-bold uppercase tracking-widest">
                  Friday
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {schedule.map((row, index) => (
                <tr
                  key={row.time}
                  className={`${
                    index % 2 === 1 ? "bg-surface-container-low" : ""
                  } transition-colors hover:bg-primary/5`}
                >
                  <td className="border-r border-white/5 p-6 font-label font-bold text-primary">
                    {row.time}
                  </td>
                  <td className="p-6">
                    <span className="block font-bold">{row.monday.class}</span>
                    <span className="text-xs text-zinc-500">
                      {row.monday.coach}
                    </span>
                  </td>
                  <td className="p-6">
                    <span className="block font-bold">
                      {row.tuesday.class}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {row.tuesday.coach}
                    </span>
                  </td>
                  <td className="p-6">
                    <span className="block font-bold">
                      {row.wednesday.class}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {row.wednesday.coach}
                    </span>
                  </td>
                  <td className="p-6">
                    <span className="block font-bold">
                      {row.thursday.class}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {row.thursday.coach}
                    </span>
                  </td>
                  <td className="p-6">
                    <span className="block font-bold">{row.friday.class}</span>
                    <span className="text-xs text-zinc-500">
                      {row.friday.coach}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
