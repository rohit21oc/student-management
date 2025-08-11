import { Component } from '@angular/core';
import { GridApi, GridReadyEvent,ColDef } from 'ag-grid-community';
import { Student } from './model/student'
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  gridApi: any;
  gridColumnApi: any;

  


  columnDefs:ColDef<Student>[] = [
    { field: 'id', headerName: 'Student ID', width: 60,sortable: true, filter: true ,resizable: true },
    { field: 'name', headerName: 'Name', minWidth: 120,sortable: true, filter: true,resizable: true},
    { field: 'course', headerName: 'Course', minWidth: 120,sortable: true, filter: true ,resizable: true},
    { 
      field: 'marks', 
      headerName: 'Marks', 
      flex: 1,
      sortable: true, filter: true,
      cellStyle: (params: any) => {
        return params.value < 40 
          ? { backgroundColor: '#f8d7da', color: '#721c24', fontWeight: 'bold' } 
          : null;
      }
    }
  ];

 rowData: Student[] = [
  { id: 1, name: 'Rohit', course: 'Math', marks: 78 },
  { id: 2, name: 'Amit', course: 'Science', marks: 35 },
  { id: 3, name: 'Sita', course: 'History', marks: 90 },
  { id: 4, name: 'Gita', course: 'English', marks: 25 },
  { id: 5, name: 'Karan', course: 'Biology', marks: 60 },
  { id: 6, name: 'Nina', course: 'Math', marks: 88 },
  { id: 7, name: 'Anil', course: 'Science', marks: 32 },
  { id: 8, name: 'Rekha', course: 'History', marks: 75 },
  { id: 9, name: 'Vinod', course: 'English', marks: 55 },
  { id: 10, name: 'Tina', course: 'Biology', marks: 45 },
  { id: 11, name: 'Mohan', course: 'Math', marks: 39 },
  { id: 12, name: 'Pooja', course: 'Science', marks: 92 },
  { id: 13, name: 'Ramesh', course: 'History', marks: 70 },
  { id: 14, name: 'Preeti', course: 'English', marks: 20 },
  { id: 15, name: 'Deepak', course: 'Biology', marks: 50 },
  { id: 16, name: 'Suman', course: 'Math', marks: 82 },
  { id: 17, name: 'Lalit', course: 'Science', marks: 41 },
  { id: 18, name: 'Neha', course: 'History', marks: 67 },
  { id: 19, name: 'Sunil', course: 'English', marks: 33 },
  { id: 20, name: 'Kavita', course: 'Biology', marks: 91 }
];



onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    this.gridApi.sizeColumnsToFit();
  }

  onPageSizeChanged(event: any) {
    const newSize = Number(event.target.value);
    this.gridApi.paginationSetPageSize(newSize);
  }

exportToExcel() {
    this.gridApi.exportDataAsExcel();
  }

}
