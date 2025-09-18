import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar } from '../shared/navbar/navbar';

@Component({
  selector: 'app-patient',
  imports: [RouterModule, Navbar],
  templateUrl: './patient.html',
  styleUrl: './patient.css'
})
export class Patient {

}
