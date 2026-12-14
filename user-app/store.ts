import type { User } from './user.ts';

const users: User[] = [];
let nextId = 1;

export function addUser(name: string, email: string): User | undefined {
  if (name.trim().length === 0 || !email.includes('@')) {
    return undefined;
  }
  const user: User = { id: nextId++, name: name.trim(), email };
  users.push(user);
  return user;
}

export function listNames(): string[] {
  return users.map((u) => u.name);
}

export function findUser(id: number): User | undefined {
  return users.find((u) => u.id === id);
}

export function deleteUser(id: number): boolean {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return false;
  }
  users.splice(index, 1);
  return true;
}

export function updateName(id: number, newName: string): boolean {
  const user = users.find((u) => u.id === id);
  if (!user) {
    return false;
  }
  user.name = newName;
  return true;
}

export function updateEmail(id: number, newEmail: string): boolean {
  if (!newEmail.includes('@')) {
    return false;
  }
  const user = users.find((u) => u.id === id);
  if (!user) {
    return false;
  }
  user.email = newEmail;
  return true;
}
export function listUsers(): User[] {
  return users;
}
