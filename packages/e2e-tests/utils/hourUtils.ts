export function generateHourTiles(
  start: string,
  end: string,
  stepMinutes: number,
): string[] {
  const result: string[] = [];
  let [startHour, startMinute] = start.split(":").map(Number);
  let [endHour, endMinute] = end.split(":").map(Number);

  let current = new Date(0, 0, 0, startHour, startMinute);
  const endTime = new Date(0, 0, 0, endHour, endMinute);

  while (current <= endTime) {
    const hours = current.getHours().toString().padStart(2, "0");
    const minutes = current.getMinutes().toString().padStart(2, "0");
    result.push(`${hours}:${minutes}`);
    current.setMinutes(current.getMinutes() + stepMinutes);
  }
  return result;
}
