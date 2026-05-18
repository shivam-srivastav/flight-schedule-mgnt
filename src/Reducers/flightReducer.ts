import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { DayOfOperation, DflightData, Status } from '../types'
type DflightState = {
    flightsData: Record<string, DflightData>,
    originalFlightsData?: Record<string, DflightData>,
    isLoading: boolean,
    appliedFilters?: {
        dateRange?: {
            startDate: Date | string,
            endDate: Date | string,
        },
        daysOfOperation?: DayOfOperation[],
        status?: Status | '',
        aoc?: string,
        bodyType?: string
    }
}

const initialState: DflightState = {
    flightsData: {},
    originalFlightsData: {},
    isLoading: true,
    appliedFilters: {
        dateRange: {
            startDate: '',
            endDate: ''
        },
        daysOfOperation: [],
        status: '',
        aoc: '',
        bodyType: ''
    }
}

const flightReducer = createSlice({
    name: 'flight',
    initialState,
    reducers: {
        setFlightsData: (state, action: PayloadAction<any[]>) => {
            const flightData = action.payload.reduce((acc: any[], flight: any) => {
                return { ...acc, [flight.id]: flight };
            }, {})

            state.flightsData = flightData;
            state.originalFlightsData = flightData;
        },
        setUpdatedFlightData: (state, action: PayloadAction<{ id: string, updatedData: any }>) => {
            const { id, updatedData } = action.payload;
            const updatedFlight = state.flightsData[id];
            console.log(updatedFlight, "updatedFlight")
            state.flightsData[id] = {
                ...updatedFlight,
                ...updatedData
            }
            window.alert("Flight data updated successfully!")
        },
        setIsLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setDeletedFlightData: (state, action: PayloadAction<string>) => {
            const id: string = action.payload;
            delete state.flightsData[id];
        },
        setResetFilteredFlightData: (state) => {
            state.flightsData = state.originalFlightsData || {};
        },
        setBulkDeletedFlightData: (state, action: PayloadAction<string[]>) => {
            const ids: string[] = action.payload;
            ids.forEach(id => {
                delete state.flightsData[id];
            });
        },
        setAppliedFilters: (state, action: PayloadAction<any>) => {
            state.appliedFilters = {
                ...state.appliedFilters,
                ...action.payload
            }
            if (!state.appliedFilters) {
                return;
            }
            console.log(state.appliedFilters, "appliedFilters")
            if (state.appliedFilters && Object.keys(state.appliedFilters).length > 0) {
                let filteredData = Object.values(state.originalFlightsData || {});
                if (state.appliedFilters.dateRange?.startDate && state.appliedFilters.dateRange?.endDate) {
                    const { startDate, endDate } = state.appliedFilters.dateRange;
                    const start = new Date(startDate);
                    const end = new Date(endDate);
                    filteredData = filteredData.filter((flight: any) => {
                        const flightStartDate = new Date(flight.startDate);
                        const flightEndDate = new Date(flight.endDate);
                        if (flightStartDate >= start && flightStartDate <= end) {
                            return true;
                        }
                        if (flightEndDate >= start && flightEndDate <= end) {
                            return true;
                        }
                        if (flightStartDate <= start && flightEndDate >= end) {
                            return true;
                        }
                        return false;
                    });
                }
                if (state.appliedFilters.daysOfOperation && state.appliedFilters.daysOfOperation.length > 0) {
                    filteredData = filteredData.filter((flight: any) => {
                        return state.appliedFilters?.daysOfOperation?.some(day => flight.daysOfOperation.includes(day));
                    });
                }
                if (state.appliedFilters.status) {
                    filteredData = filteredData.filter((flight: any) => {
                        return flight.status === state.appliedFilters?.status;
                    });
                }
                if (state.appliedFilters.aoc) {
                    filteredData = filteredData.filter((flight: any) => {
                        return flight.aoc.toLowerCase().includes(state.appliedFilters?.aoc?.toLowerCase() || '');
                    });
                }
                if (state.appliedFilters.bodyType) {
                    console.log(state.appliedFilters.bodyType, "bodyType", filteredData)
                    filteredData = filteredData.filter((flight: any) => {
                        return flight.bodyType.toLowerCase() === state.appliedFilters?.bodyType?.toLowerCase() || '';
                    });
                }
                state.flightsData = filteredData.reduce((acc: Record<string, DflightData>, flight: DflightData) => {
                    return { ...acc, [flight.id]: flight };
                }, {})
            }

        },
        setFilteredFlightData: (state, action: PayloadAction<any>) => {
            const { mode, ...flightData } = action.payload;
            if (mode === 'SEARCH') {
                if (!flightData.searchTerm) {
                    return;
                }
                const filteredData = Object.values(state.flightsData).filter((flight: any) => {
                    return flight.flightNumber.toLowerCase().includes(flightData.searchTerm.toLowerCase()) ||
                        flight.origin.toLowerCase().includes(flightData.searchTerm.toLowerCase()) ||
                        flight.destination.toLowerCase().includes(flightData.searchTerm.toLowerCase());
                });
                state.flightsData = filteredData.reduce((acc: Record<string, DflightData>, flight: DflightData) => {
                    return { ...acc, [flight.id]: flight };
                }, {})  

                // Handle search filter
            }

            if (!flightData) {
                return;
            }

        },
    },
})

export const {
    setFlightsData,
    setUpdatedFlightData,
    setIsLoading,
    setDeletedFlightData,
    setBulkDeletedFlightData,
    setFilteredFlightData,
    setResetFilteredFlightData,
    setAppliedFilters } = flightReducer.actions

export default flightReducer.reducer