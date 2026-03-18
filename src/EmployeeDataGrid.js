import React, { useState, useMemo, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import './EmployeeDataGrid.css';

ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeDataGrid = ({ employees }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const gridRef = useRef(null);

  const columnDefs = [
    { headerName: 'First Name', field: 'firstName', flex: 1, minWidth: 120 },
    { headerName: 'Last Name', field: 'lastName', flex: 1, minWidth: 120 },

    { headerName: 'Email', field: 'email', flex: 2, minWidth: 220 },

    { headerName: 'Department', field: 'department', flex: 1.2, minWidth: 140 },
    { headerName: 'Position', field: 'position', flex: 1.5, minWidth: 160 },

    {
      headerName: 'Salary',
      field: 'salary',
      flex: 1,
      minWidth: 120,
      valueFormatter: (p) =>
        p.value ? `$${p.value.toLocaleString()}` : '',
    },

    { headerName: 'Age', field: 'age', flex: 0.6, minWidth: 80 },
    { headerName: 'Location', field: 'location', flex: 1.2, minWidth: 140 },
    { headerName: 'Hire Date', field: 'hireDate', flex: 1, minWidth: 130 },
    { headerName: 'Rating', field: 'performanceRating', flex: 0.7, minWidth: 100 },
    { headerName: 'Projects', field: 'projectsCompleted', flex: 0.7, minWidth: 100 },

    // ✅ KEEP your original badge UI
    {
      headerName: 'Status',
      field: 'isActive',
      flex: 0.8,
      minWidth: 110,
      cellRenderer: (params) => (
        <span className={params.value ? 'status-active' : 'status-inactive'}>
          {params.value ? 'Active' : 'Inactive'}
        </span>
      ),
    },

    {
      headerName: 'Skills',
      field: 'skills',
      flex: 2.5,
      minWidth: 260,
      valueFormatter: (params) => params.value?.join(', ') || '',
    },

    {
      headerName: 'Manager',
      field: 'manager',
      flex: 1.2,
      minWidth: 160,
      valueFormatter: (params) => params.value || 'N/A',
    },
  ];

  // ✅ Tooltip for ALL columns
  const defaultColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    tooltipValueGetter: (params) => {
      if (!params.value) return '';

      if (Array.isArray(params.value)) {
        return params.value.join(', ');
      }

      return params.value.toString();
    },
  };

  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return employees;

    const term = searchTerm.toLowerCase();

    return employees.filter((e) =>
      Object.values({
        ...e,
        skills: e.skills?.join(' '),
        status: e.isActive ? 'active' : 'inactive',
      })
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  }, [employees, searchTerm]);

  return (
    <div className="employee-grid-main">
      {/* Search */}
      <div className="search-container">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="global-search"
            placeholder="Search anything..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>

        <div className="search-info">
          Showing {filteredData.length} of {employees.length}
        </div>
      </div>

      {/* Grid */}
      <div className="grid-wrapper ag-theme-quartz">
        <AgGridReact
          ref={gridRef}
          columnDefs={columnDefs}
          rowData={filteredData}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={25}
          rowSelection="multiple"
          animateRows={true}
          rowHeight={45}
          enableBrowserTooltips={true}  // ✅ hover shows full data
          onGridReady={(params) => params.api.sizeColumnsToFit()}
          onGridSizeChanged={(params) => params.api.sizeColumnsToFit()}
        />
      </div>
    </div>
  );
};

export default EmployeeDataGrid;