import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    users: any[] = [];

    constructor() {
        this.generateUsers();
    }

    generateUsers() {
        for (let i = 1; i <= 2000; i++) {
            this.users.push({
                id: i,
                name: "User" + i,
                dob: (1985 + i % 30) + "-" +
                    String(1 + (i * 5) % 12).padStart(2, '0') + "-" +
                    String(1 + (i * 11) % 28).padStart(2, '0'),
                email: "user" + i + "_" + ((i * 137) % 1000) + "@mail.com",
                phone: "9" + String(100000000 + ((i * 73856093) % 900000000)),
                salary: 5000 + ((i * 1379) % 50000)
            });
        }
    }

    getUsers() {
        return this.users;
    }

    addUser(user: any) {
        user.id = Date.now();
        this.users.push(user);
    }

    deleteUser(id: number) {
        this.users = this.users.filter(u => u.id !== id);
    }

    updateUser(updatedUser: any) {
        const index = this.users.findIndex(u => u.id === updatedUser.id);
        if (index > -1) {
            this.users[index] = updatedUser;
        }
    }

    getUserById(id: number) {
        return this.users.find(u => u.id === id);
    }
}
