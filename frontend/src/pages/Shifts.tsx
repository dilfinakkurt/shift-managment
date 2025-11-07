import { FormEvent, useEffect, useState } from "react";
import { Shift, createShift, deleteShift, listShifts } from "../api";
import { useNavigate } from "react-router-dom";

export default function Shifts() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    listShifts()
      .then(setShifts)
      .catch((e) => {
        if (String(e).includes("401")) navigate("/login");
      });
  }, [navigate]);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    if (!title) return;
    const now = new Date();
    const res = await createShift({
      title,
      start_at: now.toISOString(),
      end_at: new Date(now.getTime() + 2 * 3600000).toISOString(),
      status: "published",
    });
    setShifts((s) => [res, ...s]);
    setTitle("");
  }

  async function onDelete(id: number) {
    await deleteShift(id);
    setShifts((s) => s.filter((x) => x.id !== id));
  }

  return (
    <div>
      <h2 className="section-title">Shift planner</h2>
      <form onSubmit={onCreate} className="form-inline">
        <input
          className="input"
          placeholder="New shift title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="button-primary" type="submit">
          Create shift
        </button>
      </form>
      <div className="shift-grid">
        {shifts.map((s) => (
          <div className="shift-card" key={s.id}>
            <div className="shift-title">{s.title}</div>
            <div className="shift-time">
              {new Date(s.start_at).toLocaleString()} → {new Date(s.end_at).toLocaleString()}
            </div>
            <button onClick={() => onDelete(s.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}


