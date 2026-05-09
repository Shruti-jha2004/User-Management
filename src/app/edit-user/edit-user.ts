import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../user.service';
// import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-user.html',
  styleUrls: ['./edit-user.scss']
})
export class EditUser {

  id!: number;
  name = '';
  dob = '';
  email = '';
  phone = '';
  salary: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    const user = this.userService.getUserById(this.id);

    if (user) {
      this.name = user.name;
      this.dob = user.dob;
      this.email = user.email;
      this.phone = user.phone;
      this.salary = user.salary;
    }
  }
  cancelForm() {

    this.router.navigate(['/users']);
  }

  submitForm() {

    const updatedUser = {
      id: this.id,
      name: this.name,
      dob: this.dob,
      email: this.email,
      phone: this.phone,
      salary: this.salary
    };

    this.userService.updateUser(updatedUser);

    this.router.navigate(['/users']);
  }
}
