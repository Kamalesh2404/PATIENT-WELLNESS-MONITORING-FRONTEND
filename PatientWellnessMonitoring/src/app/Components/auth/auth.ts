import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar } from '../shared/navbar/navbar';

@Component({
  selector: 'app-auth',
  imports: [RouterModule, Navbar],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {

}
