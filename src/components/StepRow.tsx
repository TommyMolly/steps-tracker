type StepRowProps = {
  date: string;
  km: number;
  onEdit: (date: string, km: number) => void;
  onDelete: (date: string) => void;
};

export default function StepRow({ date, km, onEdit, onDelete }: StepRowProps) {
  return (
    <tr>
      <td>{date}</td>
      <td>{km}</td>
      <td>
        <button onClick={() => onEdit(date, km)}>✎</button>
        <button onClick={() => onDelete(date)}>✘</button>
      </td>
    </tr>
  );
}
