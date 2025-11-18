import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // ✅ correct import

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home-clean.css'],
  imports: [RouterModule]
})
export class Home { }
