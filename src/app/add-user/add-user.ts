import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-user.html',
  styleUrls: ['./add-user.scss']
})
export class AddUser {

  name = '';
  dob = '';
  email = '';
  phone = '';
  salary: number | null = null;

  constructor(private userService: UserService, private router: Router) { }

  submitForm() {

    const user = {
      name: this.name,
      dob: this.dob,
      email: this.email,
      phone: this.phone,
      salary: this.salary
    };

    this.userService.addUser(user);

    this.router.navigate(['/users']);
  }
}
