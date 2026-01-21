import { Controller, Get, Param } from '@nestjs/common';

interface User {
  id: number;
  name: string;
  email: string;
}

@Controller('users')
export class UsersController {
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
    },
    {
      id: 2,
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
    },
    {
      id: 3,
      name: 'Jim Doe',
      email: 'jim.doe@example.com',
    },
  ];

  @Get()
  getUsers() {
    return this.users;
  }
  @Get(':id')
  getUser(@Param('id') id: string) {
    return this.users.find((user) => user.id === parseInt(id));
  }
}
