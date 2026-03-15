import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export function Calendar(props) {
  const { selected, mode, onSelect, ...restProps } = props;

  return (
    <DayPicker
      mode={mode}
      selected={selected}
      onSelect={onSelect}
      {...restProps}
    />
  );
}
