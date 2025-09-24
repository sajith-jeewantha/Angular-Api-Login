import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [JsonPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  http = inject(HttpClient)

  constructor() {
    this.getUsers();
  }

  userList: any[] =[];

  getUsers() {
    this.http.get('https://freeapi.miniprojectideas.com/api/User/GetAllUsers').subscribe({
      next: (response:any) => {
        debugger
        console.log(response)
        this.userList = response.data
      },
      error: (error) => {
        debugger
        console.log(error.error)
      }
    })
  }
}
