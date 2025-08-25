import { useState, useEffect } from "react";

type StepFormProps = {
  onSubmit: (date: string, km: number, editDate: string | null) => void;
  editDate: string | null;
  editKm: number | null;
};

export default function StepForm({ onSubmit, editDate, editKm }: StepFormProps) {
  const [date, setDate] = useState<string>("");
  const [km, setKm] = useState<string>("");

  useEffect(() => {
    if (editDate && editKm !== null) {
      setDate(editDate);
      setKm(editKm.toString());
    }
  }, [editDate, editKm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !km) return;
    onSubmit(date, parseFloat(km), editDate);
    setDate("");
    setKm("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Дата (ДД.MM.ГГ)"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        type="number"
        placeholder="Пройдено км"
        value={km}
        onChange={(e) => setKm(e.target.value)}
      />
      <button type="submit">OK</button>
    </form>
  );
}
