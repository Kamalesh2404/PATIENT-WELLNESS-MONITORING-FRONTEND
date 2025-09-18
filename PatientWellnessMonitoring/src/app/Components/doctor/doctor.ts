import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar } from '../shared/navbar/navbar';

@Component({
  selector: 'app-doctor',
  imports: [RouterModule, Navbar],
  templateUrl: './doctor.html',
  styleUrl: './doctor.css'
})
export class Doctor {

}
