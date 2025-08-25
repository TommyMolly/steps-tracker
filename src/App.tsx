import { useState, useEffect } from "react";
import StepForm from "./components/StepForm";
import StepTable from "./components/StepTable";

type StepData = {
  date: string;
  km: number;
};

function App() {
  const [data, setData] = useState<StepData[]>([]);
  const [editDate, setEditDate] = useState<string | null>(null);
  const [editKm, setEditKm] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("steps-data");
    if (saved) {
      try {
        const parsed: StepData[] = JSON.parse(saved);
        setData(parsed);
      } catch (e) {
        console.error("Ошибка чтения localStorage", e);
      }
    }
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      localStorage.setItem("steps-data", JSON.stringify(data));
    } else {
      localStorage.removeItem("steps-data");
    }
  }, [data]);

  const handleSubmit = (date: string, km: number, editDate: string | null) => {
    let newData: StepData[];

    if (editDate) {
      newData = data.map((item) =>
        item.date === editDate ? { ...item, km } : item
      );
      setEditDate(null);
      setEditKm(null);
    } else {
      const existing = data.find((item) => item.date === date);
      if (existing) {
        newData = data.map((item) =>
          item.date === date ? { ...item, km: item.km + km } : item
        );
      } else {
        newData = [...data, { date, km }];
      }
    }

    newData.sort((a, b) => {
      const [da, ma, ya] = a.date.split(".").map(Number);
      const [db, mb, yb] = b.date.split(".").map(Number);
      return new Date(yb, mb - 1, db).getTime() - new Date(ya, ma - 1, da).getTime();
    });

    setData(newData);
  };

  const handleDelete = (delDate: string) => {
    setData(data.filter((item) => item.date !== delDate));
  };

  const handleEdit = (date: string, km: number) => {
    setEditDate(date);
    setEditKm(km);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "sans-serif" }}>
      <h2>Steps</h2>
      <StepForm onSubmit={handleSubmit} editDate={editDate} editKm={editKm} />
      <StepTable data={data} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;
