import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralService } from '../../Services/general-service';
@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})

export class Notification implements OnInit {
  notification:any[]=[];
  patientId="5";
 
  constructor(private generalService:GeneralService){}
  ngOnInit(): void {

    this.getData();
    
  }
  getData() {
  this.generalService.getnotification(this.patientId).subscribe((res: any[]) => {
    this.notification=res;
   
    
  });
}


}






