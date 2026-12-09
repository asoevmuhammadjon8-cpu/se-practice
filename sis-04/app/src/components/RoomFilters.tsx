// The user's requirements: attendees (F1) and required equipment (F2). Presentation only.
type Props = {
  attendees: number;
  equipmentOptions: string[];
  selected: string[];
  onAttendees: (value: number) => void;
  onToggle: (item: string) => void;
};

export default function RoomFilters({ attendees, equipmentOptions, selected, onAttendees, onToggle }: Props) {
  return (
    <fieldset className="card filters">
      <legend>Requirements</legend>
      <label className="attendees">
        Attendees
        <input
          type="number"
          min={1}
          value={attendees}
          onChange={(e) => onAttendees(Number(e.target.value) || 0)}
        />
      </label>
      <div className="equipment" role="group" aria-label="Required equipment">
        {equipmentOptions.map((item) => (
          <label key={item} className="check">
            <input type="checkbox" checked={selected.includes(item)} onChange={() => onToggle(item)} />
            {item}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
