import { Component, OnInit } from '@angular/core';
import { NotificationServices } from '../services/notification-services';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})

export class Notification implements OnInit {
  notification:any[]=[];
  patientId="5";
 
  constructor(private service:NotificationServices){}
  ngOnInit(): void {

    this.getData();
    
  }
  getData() {
  this.service.getnotification(this.patientId).subscribe((res: any[]) => {
    this.notification=res;
   
    
  });
}


}






