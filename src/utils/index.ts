import type { DayOfOperation } from "../types";

const dayMap: Record<number, string> = {
    1: 'Mon',
    2: 'Tues',
    3: 'Wed',
    4: 'Thurs',
    5: 'Fri',
    6: 'Sat',
    7: 'Sun',
};

const parseDaysOfOperation = (days: DayOfOperation[]): string[] => {
    return days.map((day) => dayMap[day] || 'Unknown');
};

export { parseDaysOfOperation };