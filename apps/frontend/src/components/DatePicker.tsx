import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";

type Props = {
  date: Date;
  setDate: (date: Date) => void;
};

export function DatePicker({ date, setDate }: Props) {
  return (
    <DayPicker
      animate
      mode="single"
      required={true}
      disabled={[{ dayOfWeek: [0, 6] }, { before: new Date() }]}
      selected={date}
      onSelect={setDate}
      style={{
        display: "flex",
        justifyContent: "center",
      }}
    />
  );
}
