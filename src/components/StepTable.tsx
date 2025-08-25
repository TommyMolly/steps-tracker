import StepRow from "./StepRow";

type StepData = {
  date: string;
  km: number;
};

type StepTableProps = {
  data: StepData[];
  onEdit: (date: string, km: number) => void;
  onDelete: (date: string) => void;
};

export default function StepTable({ data, onEdit, onDelete }: StepTableProps) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Дата (ДД.MM.ГГ)</th>
          <th>Пройдено км</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <StepRow
            key={item.date}
            date={item.date}
            km={item.km}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}
