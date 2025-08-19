import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

}

/*
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'] // ✅ use styleUrls (plural)
})
export class Profile {
  imgPath: string = 'assets/Abel.jpg'; // ✅ lowercase 'string'

  constructor(private router: Router) {}
}*/

