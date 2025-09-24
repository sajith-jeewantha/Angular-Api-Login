import { JsonPipe } from '@angular/common';
import { Component, inject, resource } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [JsonPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor() {
  }

  userData = resource({
    loader: () => {
      return fetch('https://freeapi.miniprojectideas.com/api/User/GetAllUsers', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('Token')}`,
          'Content-Type': 'application/json'
        }
      })
        .then(res => res.json())
        .then(data => {
          // console.log(data);
          return data;
        })
        .catch(err => {
          // console.error("Error fetching user data:", err);
          throw err;
        });
    }
  })
  
}
