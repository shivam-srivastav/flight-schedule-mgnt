import { useState } from 'react';
import './filter.style.css';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks';
import { parseDaysOfOperation } from '../../utils';
import { setAppliedFilters, } from '../../Reducers/flightReducer';
import type { DayOfOperation } from '../../types';
const Filters = () => {
    const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

    const [dateRange, setDateRange] = useState<{ startDate: string, endDate: string }>({ startDate: '', endDate: '' });
    const [daysOfOperation, setDaysOfOperation] = useState<DayOfOperation[]>([]);
    const [status, setStatus] = useState<string>('');
    const [aoc, setAoc] = useState<string>('');
    const [bodyType, setBodyType] = useState<string>('');

    const dispatch = useAppDispatch();
   
    const appliedFilters = useAppSelector((state) => state.flight.appliedFilters);
    
    const applieddateRange = appliedFilters?.dateRange;
    const appliedDaysOfOperation = appliedFilters?.daysOfOperation||[];
    const appliedStatus = appliedFilters?.status;
    const appliedAoc = appliedFilters?.aoc;
    const appliedBodyType = appliedFilters?.bodyType;


    const parsedAppliedDaysOfOperation = parseDaysOfOperation(appliedFilters?.daysOfOperation || []);
    const applyStatus= appliedAoc || appliedStatus || appliedBodyType|| appliedDaysOfOperation.length > 0|| applieddateRange?.endDate || applieddateRange?.startDate ? true : false;

    const handleDateRange = () => {
        console.log("Applying date range filter with values:", dateRange);
        dispatch(setAppliedFilters
            ({
                dateRange: {
                    startDate: dateRange.startDate,
                    endDate: dateRange.endDate
                },
            })
        );
        setSelectedFilter(null);

    }

    const handleDaysofOperation = () => {
        dispatch(setAppliedFilters
            ({
                daysOfOperation: daysOfOperation,
            })
        );
            setSelectedFilter(null);
        // Implement the logic to filter the flight data based on the selected days of operation
    }
    const handleStatusChange = () => {
        dispatch(setAppliedFilters
            ({
                status: status,
            })
        );
        setSelectedFilter(null);
        // Implement the logic to filter the flight data based on the selected status
    }
    const handleAocChange = () => {
       dispatch(setAppliedFilters
        ({
            aoc: aoc,
        })
       );
         setSelectedFilter(null);
        // Implement the logic to filter the flight data based on the entered AOC
    }
    const handleBodyTypeChange = () => {
        console.log("Applying body type filter with value:", bodyType);
        dispatch(setAppliedFilters
            ({
                bodyType: bodyType,
            })
        );
        setSelectedFilter(null);
        // Implement the logic to filter the flight data based on the selected body type
    }
    
    const handleInputDaysOfOperationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = e.target;
        const dayValue = Number(value) as DayOfOperation;

        setDaysOfOperation(prev =>
            checked
                ? [...prev, dayValue]
                : prev.filter(v => v !== dayValue)
        );
    }   
    const handleRemoveFilter = (filterType: string) => {
        if (filterType === 'Body Type') {
            setBodyType('');
            dispatch(setAppliedFilters({
                bodyType: '',
            }));
        }
        if (filterType === 'Date Range') {
            setDateRange({ startDate: '', endDate: '' });
            dispatch(setAppliedFilters({
                dateRange: {
                    startDate: null,
                    endDate: null
                },
            }));    
        }
        if (filterType === 'Days of Operation') {
            setDaysOfOperation([]);
            dispatch(setAppliedFilters({
                daysOfOperation: [],
            }));
        }
        if (filterType === 'Status') {
            setStatus('');
            dispatch(setAppliedFilters({
                status: '',
            }));
        }
        if (filterType === 'AOC') {
            setAoc('');
            dispatch(setAppliedFilters({
                aoc: '',
            }));
        }
    }
        // Implement logic to remove other filters based on the filter type
        // Implement logic to remove the applied filter based on the filter type
    const renderFilterDetails = () => {
        if (!selectedFilter) return null;
        switch (selectedFilter) {
            case 'Date Range':
                return (
                    <div >
                        <label htmlFor="start-date">Start Date:</label>
                        <input value={dateRange.startDate} onChange={(e) => setDateRange({ ...dateRange, startDate: e?.target.value })} type="date" id="start-date" name="start-date" />
                        <label htmlFor="end-date">End Date:</label>
                        <input value={dateRange.endDate} onChange={(e) => setDateRange({ ...dateRange, endDate: e?.target.value })} type="date" id="end-date" name="end-date" />
                        <button onClick={() => handleDateRange()} style={{ marginLeft: '8px' }}>Apply</button>
                    </div>
                );
            case 'Days of Operation':
                return (
                    <>
                        <div id="days" data-name="days">
                            <label><input onChange={handleInputDaysOfOperationChange}  type="checkbox" value={1} /> Monday</label>
                            <label><input onChange={handleInputDaysOfOperationChange} type="checkbox" value={2} /> Tuesday</label>
                            <label><input onChange={handleInputDaysOfOperationChange} type="checkbox" value={3} /> Wednesday</label>
                            <label><input onChange={handleInputDaysOfOperationChange} type="checkbox" value={4} /> Thursday</label>
                            <label><input onChange={handleInputDaysOfOperationChange} type="checkbox" value={5} /> Friday</label>
                            <label><input onChange={handleInputDaysOfOperationChange} type="checkbox" value={6} /> Saturday</label>
                            <label><input onChange={handleInputDaysOfOperationChange} type="checkbox" value={7} /> Sunday</label>
                            <button onClick={handleDaysofOperation} style={{ marginLeft: '8px' }}>Apply</button>
                        </div>
                    </>
                );
            case 'Body Type':
                return (
                    <div>
                        <select id="body-type" name="body-type" onChange={(e) => setBodyType(e.target.value)}>
                            <option value="narrow_body">Narrow Body</option>
                            <option value="wide_body">Wide Body</option>
                        </select>
                        <button onClick={handleBodyTypeChange} style={{ marginLeft: '8px' }}>Apply</button>
                    </div>
                );
            case 'Status':
                return (
                    <div>
                        <select id="status" name="status" onChange={(e) => setStatus(e.target.value)}>
                            <option value="Active">Active</option>
                            <option value="Inactive">InActive</option>
                        </select>
                        <button onClick={handleStatusChange} style={{ marginLeft: '8px' }}>Apply</button>
                    </div>
                );
            case 'AOC':
                return (
                    <div>
                        <label htmlFor="aoc">Enter AOC:</label>
                        <input onChange={(e)=>{setAoc(e.target.value)}} type="text" id="aoc" name="aoc" />
                        <button onClick={handleAocChange} style={{ marginLeft: '8px' }}>Apply</button>
                    </div>
                );
            // add other cases if needed
            default:
                return null;
        }
    };
    const handleFilterSelection = (filter: string) => {
        if (selectedFilter === filter) {
            setSelectedFilter(null); // Deselect if the same filter is clicked again
        } else {
            setSelectedFilter(filter);
        }
    }
    return (
        <>
            <div className='filter-content'>
                <p>Filter Options: </p>
                <ul>
                    <li><button onClick={() => handleFilterSelection('Date Range')}>Filter by Date Range</button></li>
                    <li><button onClick={() => handleFilterSelection('Days of Operation')}>Days of operation</button></li>
                    <li><button onClick={() => handleFilterSelection('Status')}>Status</button></li>
                    <li><button onClick={() => handleFilterSelection('AOC')}>AOC</button></li>
                    <li><button onClick={() => handleFilterSelection('Body Type')}>Body type</button></li>
                </ul>
            </div>

            {selectedFilter && (
                <div className='selected-filter'>
                    <p>Selected Filter: {selectedFilter}</p>
                    {renderFilterDetails()}
                </div>
            )}
            {
                applyStatus && (
                    <div className='applied-filters'>
                        <h4 style={{textAlign: 'left'}}>Applied Filters:</h4>
                        <div className='filter-list'>
                            {applieddateRange?.endDate && applieddateRange?.startDate && <span>
                                Date Range: <b>
                                    {String(applieddateRange.startDate)} to{" "}
                                    {String(applieddateRange.endDate)}
                                </b>
                                <button onClick={() => handleRemoveFilter('Date Range')}>X</button>
                            </span>}
                            {appliedDaysOfOperation?.length > 0 && <span>Days of Operation:<b> {parsedAppliedDaysOfOperation?.join(', ')}</b> <button onClick={() => handleRemoveFilter('Days of Operation')}>X</button></span>}
                            {appliedStatus && <span>Status: <b>{appliedStatus}</b> <button onClick={() => handleRemoveFilter('Status')}>X</button></span>}
                            {appliedAoc && <span>AOC: <b>{appliedAoc}</b> <button onClick={() => handleRemoveFilter('AOC')}>X</button></span>}
                            {appliedBodyType && <span>Body Type: <b>{appliedBodyType}</b> <button onClick={() => handleRemoveFilter('Body Type')}>X</button></span>}
                       </div>
                    </div>
                )
            }
            
        </>
    );
};

export default Filters;