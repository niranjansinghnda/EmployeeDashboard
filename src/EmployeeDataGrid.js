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

  // Column definitions
  const columnDefs = [
    {
      headerName: 'ID',
      field: 'id',
      width: 70,
      sortable: true,
      filter: true,
    },
    {
      headerName: 'First Name',
      field: 'firstName',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 120,
    },
    {
      headerName: 'Last Name',
      field: 'lastName',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 120,
    },
    {
      headerName: 'Email',
      field: 'email',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 180,
    },
    {
      headerName: 'Department',
      field: 'department',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 120,
    },
    {
      headerName: 'Position',
      field: 'position',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 150,
    },
    {
      headerName: 'Salary',
      field: 'salary',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 100,
      valueFormatter: (params) => {
        if (params.value === null || params.value === undefined) {
          return '';
        }
        return '$' + params.value.toLocaleString();
      },
    },
    {
      headerName: 'Age',
      field: 'age',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 80,
    },
    {
      headerName: 'Location',
      field: 'location',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 110,
    },
    {
      headerName: 'Hire Date',
      field: 'hireDate',
      sortable: true,
      filter: true,
      width: 120,
    },
    {
      headerName: 'Performance Rating',
      field: 'performanceRating',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 130,
    },
    {
      headerName: 'Projects Completed',
      field: 'projectsCompleted',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 140,
    },
    {
      headerName: 'Status',
      field: 'isActive',
      sortable: true,
      filter: true,
      width: 90,
      cellRenderer: (params) => (
        <span className={params.value ? 'status-active' : 'status-inactive'}>
          {params.value ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      headerName: 'Skills',
      field: 'skills',
      flex: 1,
      minWidth: 150,
      cellRenderer: (params) => {
        if (!params.value) return '';
        return params.value.join(', ');
      },
    },
    {
      headerName: 'Manager',
      field: 'manager',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 140,
      valueFormatter: (params) => params.value || 'N/A',
    },
  ];

  const defaultColDef = {
    sortable: true,
    filter: true,
    resizable: true,
  };

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) {
      return employees;
    }

    const lowerSearchTerm = searchTerm.toLowerCase();
    return employees.filter((employee) => {
      return (
        employee.id.toString().includes(lowerSearchTerm) ||
        employee.firstName.toLowerCase().includes(lowerSearchTerm) ||
        employee.lastName.toLowerCase().includes(lowerSearchTerm) ||
        employee.email.toLowerCase().includes(lowerSearchTerm) ||
        employee.department.toLowerCase().includes(lowerSearchTerm) ||
        employee.position.toLowerCase().includes(lowerSearchTerm) ||
        employee.location.toLowerCase().includes(lowerSearchTerm) ||
        employee.hireDate.includes(lowerSearchTerm) ||
        (employee.manager && employee.manager.toLowerCase().includes(lowerSearchTerm)) ||
        employee.skills.some((skill) =>
          skill.toLowerCase().includes(lowerSearchTerm)
        ) ||
        (employee.isActive ? 'active' : 'inactive').includes(lowerSearchTerm) ||
        employee.age.toString().includes(lowerSearchTerm) ||
        employee.salary.toString().includes(lowerSearchTerm) ||
        employee.performanceRating.toString().includes(lowerSearchTerm) ||
        employee.projectsCompleted.toString().includes(lowerSearchTerm)
      );
    });
  }, [employees, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="employee-grid-main">
      <div className="search-container">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="global-search"
            placeholder="Search by name, email, department, position, location, skills, or any field..."
            value={searchTerm}
            onChange={handleSearchChange}
            aria-label="Global search"
          />
          {searchTerm && (
            <button
              className="clear-search-btn"
              onClick={clearSearch}
              aria-label="Clear search"
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        <div className="search-info">
          Showing {filteredData.length} of {employees.length} employees
        </div>
      </div>

      <div className="grid-wrapper ag-theme-quartz" style={{ height: '100%' }}>
        {filteredData && filteredData.length > 0 ? (
          <AgGridReact
            ref={gridRef}
            columnDefs={columnDefs}
            rowData={filteredData}
            defaultColDef={defaultColDef}
            pagination={true}
            paginationPageSize={25}
            paginationPageSizeSelector={[10, 25, 50, 100]}
            suppressMovableColumns={false}
            enableCellTextSelection={true}
            rowSelection="multiple"
            suppressRowClickSelection={false}
            animateRows={true}
            autoSizeStrategy={{ type: 'fitGridWidth' }}
            getRowHeight={() => 40}
            style={{ height: '100%', width: '100%' }}
          />
        ) : (
          <div style={{ padding: '20px', textAlign: 'center' }}>No employees found</div>
        )}
      </div>
    </div>
  );
};

export default EmployeeDataGrid;
