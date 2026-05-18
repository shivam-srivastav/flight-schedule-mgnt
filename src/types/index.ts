

export type Status = "Active" | "Inactive"

export type DflightData = {
  id: string,
  aoc: string,
  flightNumber: number,
  origin: string,
  destination: string,
  std: string,
  sta: string,
  daysOfOperation: number[],
  bodyType: string,
  startDate: Date | null,
  endDate: Date | null,
  status: Status
}
export type DayOfOperation = 1 | 2 | 3 | 4 | 5 | 6 | 7

export interface DflightState {
  flightsData: Record<string, DflightData>,
  originalFlightsData?: Record<string, DflightData>,
  isLoading: boolean,
  appliedFilters?: {
      dateRange?: {
          startDate: Date | string,
          endDate: Date | string,
      },
      daysOfOperation?: DayOfOperation[],
      status?: Status,
      aoc?: string,
      bodyType?: string
  }
} 