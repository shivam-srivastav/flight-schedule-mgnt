
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'

import { useVirtualizer, type VirtualItem } from "@tanstack/react-virtual";
import './table.style.css';
import  { useState, useRef, useMemo } from 'react';
import { setUpdatedFlightData, setIsLoading, setDeletedFlightData, setBulkDeletedFlightData } from '../../Reducers/flightReducer';
import { useAppDispatch } from '../../hooks/reduxHooks';
import type { DflightData } from '../../types';
import { parseDaysOfOperation } from '../../utils';

const Table = ({ data }: { data: DflightData[] }) => {
    const [editRowId, setEditRowId] = useState<string | null>(null);
    const [editData, setEditData] = useState<any>({
        endDate: "",
        startDate: "",
        status: 'Active',
        sta: '',
        std: ''         
    });
    const [selectedRows, setSelectedRows] = useState<Record<string, boolean>>({});

    const parentRef = useRef<HTMLDivElement>(null);

    const dispatchData = useAppDispatch();
    
    const handdleSaveEditClick = (rowId: string) => {
        dispatchData(setIsLoading(true));
        const updatedData: Partial<DflightData> = {
            id: rowId,
            endDate: editData.endDate ?? null,
            startDate: editData.startDate ?? null,
            status: editData.status ?? 'Active',
            sta: editData.sta ?? '',
            std: editData.std ?? ''
        };
        //remove null or empty values from updatedData
        Object.keys(updatedData).forEach(key => {
            if (updatedData[key as keyof DflightData] === null || updatedData[key as keyof DflightData] === '') {
                delete updatedData[key as keyof DflightData];
            }
        });
        // Implement the logic to save the changes to the data source (e.g., API call or state update)
        setTimeout(() => {
            dispatchData(setUpdatedFlightData({
                id: rowId,
                updatedData
            }));
                dispatchData(setIsLoading(false));
        }, 1000); // Simulate API call delay        
        
        setEditRowId(null); // Exit edit mode after saving  

    }
    const handleClickDeleteAll = (selectedRows: Record<string, boolean>) => {
        const idsToDelete = Object.keys(selectedRows).filter(id => selectedRows[id]);
        if (idsToDelete.length === 0) return;

        if (!window.confirm(`Are you sure you want to delete ${idsToDelete.length} selected row(s)?`)) {
            return;
        }

        dispatchData(setIsLoading(true));
        setTimeout(() => {
            dispatchData(setBulkDeletedFlightData(idsToDelete));
            dispatchData(setIsLoading(false));
        }, 1000); // Simulate API call delay

        setSelectedRows({}); // Clear selection after deletion
    }
    const handleEditClick = (rowId: string) => {
        setEditRowId(rowId);
        const rowData = data.find((item) => item.id === rowId);
        if (rowData) {
            setEditData({
                endDate: rowData.endDate,
                startDate: rowData.startDate,
                status: rowData.status,
                sta: rowData.sta,
                std: rowData.std
            });
        }
    };
    const handleStatusToggle = (rowId: string) => {
        const rowData = data.find((item) => item.id === rowId);
        if (rowData) {
            dispatchData(setIsLoading(true));
            const newStatus = rowData.status === 'Active' ? 'Inactive' : 'Active';
            setTimeout(() => {
                dispatchData(setUpdatedFlightData({
                    id: rowId,
                    updatedData: {
                        status: newStatus
                    }
                }));
                dispatchData(setIsLoading(false));
            }, 500); // Simulate API call delay

            
        }
    };

    const handleDeleteClick = (rowId: string) => {
        // Implement the logic to delete the row from the data source (e.g., API call or state update)
        console.log('Delete action for row', rowId);
        dispatchData(setDeletedFlightData(rowId));
    };
    
    const columnHelper = createColumnHelper<DflightData>()
    const columns = useMemo(() => [
        columnHelper.display({
            id: 'select', header: () => {
                const allSelected =
                    rows.length > 0 &&
                    rows.every(row => selectedRows[row.original.id]);

                return (
                    <input
                        type="checkbox"
                        checked={allSelected}
                        onChange={(e) => {
                            const checked = e.target.checked;

                            if (checked) {
                                const newSelected: Record<string, boolean> = {};

                                rows.forEach(row => {
                                    newSelected[row.original.id] = true;
                                });

                                setSelectedRows(newSelected);
                            } else {
                                setSelectedRows({});
                            }
                        }}
                    />
                );
            },
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    checked={!!selectedRows[row.original.id]}
                    onChange={(e) => {
                        setSelectedRows(prev => ({
                            ...prev,
                            [row.original.id]: e.target.checked
                        }));
                    }}
                />
            )
        }),
        columnHelper.accessor('id', {
            header: 'ID',
        }),
        columnHelper.accessor('aoc', {
            header: 'Aoc',
        }),
        columnHelper.accessor('bodyType', {
            header: 'Body Type',
        }),
        columnHelper.accessor('destination', {
            header: 'Destination',
        }),
        columnHelper.accessor('endDate', {
            header: 'End Date',
            cell: ({ row, getValue }) => {
                const endDateValue = getValue() as unknown as string | Date | null;
                const endDate = typeof endDateValue === 'string'
                    ? endDateValue
                    : endDateValue instanceof Date && !isNaN(endDateValue.getTime())
                        ? endDateValue.toISOString().slice(0, 10)
                        : '';
                return (
                    editRowId === row.original.id ? (
                        <input
                            type="date"
                            value={editData.endDate || endDate || ''}
                            onChange={(e) => setEditData({ ...editData, endDate: e.target.value })}
                        />
                    ) : (
                        <span>{endDate}</span>
                    )
                );
            }
        }),
        columnHelper.accessor('flightNumber', {
            header: 'Flight Number',
        }),
        columnHelper.accessor('origin', {
            header: 'Origin',
        }),
        columnHelper.accessor('daysOfOperation', {
            header: 'Days Of Operation',
            cell: ({ getValue }) => {
                const days = getValue() as number[];
                const parsedDays = parseDaysOfOperation(days[0] ? days : editData.daysOfOperation || [0]);
                return (
                    <span className='days-of-operation'>{parsedDays.join('|')}</span>
                );
            }
        }),
        columnHelper.accessor('startDate', {
            header: 'Start Date',
            cell: ({ row, getValue }) => {
                const startDateValue = getValue() as unknown as string | Date | null;
                const startDate = typeof startDateValue === 'string'
                    ? startDateValue
                    : startDateValue instanceof Date && !isNaN(startDateValue.getTime())
                        ? startDateValue.toISOString().slice(0, 10)
                        : '';
                return (
                    editRowId === row.original.id ? (
                        <input
                            type="date"
                            value={editData.startDate || startDate}
                            onChange={(e) => setEditData({ ...editData, startDate: e.target.value })}
                        />
                    ) : (
                        <span>{startDate}</span>
                    )
                );
            }
        }),
        columnHelper.accessor('status', {
            header: 'Status',
            cell: ({ row, getValue }) => {
                const status = (getValue() as string) || editData.status;
                return (
                    editRowId === row.original.id ? (
                        <button className={editData.status === 'Active' ? 'status-active' : 'status-inactive'} onClick={() => setEditData({ ...editData, status: editData.status === 'Active' ? 'Inactive' : 'Active' })}>
                            {editData.status || status}
                        </button>
                    ) : (
                        <button onClick={() => handleStatusToggle(row.original.id)} className={status === 'Active' ? 'status-active' : 'status-inactive'}>
                            {status}
                        </button>
                    )
                );
            }
        }),
        columnHelper.accessor('sta', {
            header: 'Arrival Time',
            cell: ({ row, getValue }) => {
                const sta = getValue() as string;
                return (
                    editRowId === row.original.id ? (
                        <input
                            type="time"
                            value={editData.sta || sta}
                            onChange={(e) => setEditData({ ...editData, sta: e.target.value })}
                        />
                    ) : (
                        <span>{sta}</span>
                    )
                );
            }
        }),
        columnHelper.accessor('std', {
            header: 'Departure Time',
            cell: ({ row, getValue }) => {
                const std = getValue() as string;
                return (
                    editRowId === row.original.id ? (
                        <input
                            type="time"
                            value={editData.std || std}
                            onChange={(e) => setEditData({ ...editData, std: e.target.value })}
                        />
                    ) : (
                        <span>{std}</span>
                    )
                );
            }
        }),
        columnHelper.display({
            id: 'action',
            header: 'Action',
            cell: (props) => (
                editRowId === props.row.original.id ? (
                    <div>
                        <button onClick={() => handdleSaveEditClick(props.row.original.id)}>Save</button>
                        <button onClick={() => setEditRowId(null)}>Cancel</button>
                    </div>
                ) : (
                    <div>
                        <button onClick={() => handleEditClick(props.row.original.id)}>Edit</button>
                        <button onClick={() => handleDeleteClick(props.row.original.id)}>Delete</button>
                    </div>
                )
            )
        }),
    ], [editRowId, editData, selectedRows, data]);


    const table = useReactTable<DflightData>({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    })
    const rows = table.getRowModel().rows;
    
    const virtualizer = useVirtualizer({
        count: rows.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 50,
        overscan: 5,
    });


    return (
        <> <div
            ref={parentRef}
            className="table-container"
        >
            <table>
                <thead
                    style={{
                        position: 'sticky',
                        top: 0,
                        background: 'white',
                        zIndex: 1,
                    }}
                >
                    {table.getHeaderGroups().map(headerGroup => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map(header => (
                                <th key={header.id}>
                                    {flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>

                <tbody
                    style={{
                        height: `${virtualizer.getTotalSize()}px`,
                        position: 'relative',
                        display: 'grid',
                    }}
                >
                    {virtualizer.getVirtualItems().map((virtualRow: VirtualItem) => {
                        const row = rows[virtualRow.index];

                        return (
                            <tr
                                key={row.id}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    transform: `translateY(${virtualRow.start}px)`,
                                    height: `${virtualRow.size}px`,
                                    display: 'flex',
                                    width: '100%',
                                    background: 'white',
                                }}
                            >
                                {row.getVisibleCells().map(cell => (
                                    <td
                                        key={cell.id}
                                        style={{
                                            flex: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            padding: '6px',
                                            boxSizing: 'border-box',
                                            height: '100%',
                                            borderBottom: '1px solid #ddd',
                                            borderRight: '1px solid #ddd',
                                        }}
                                    >
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>

        </div>
            <div style={{ padding: '8px', margin: '10px auto', textAlign: 'left' }}>
                {Object.keys(selectedRows).length > 0 && (
                    <div style={{display:'flex'}}>
                    <button onClick={()=>handleClickDeleteAll(selectedRows)}>Click here to delete All selected rows</button>
                        <p>{Object.keys(selectedRows).length} row(s) selected</p>
                    </div>    
                )}
            </div>
        </>
    );
}

export default Table;