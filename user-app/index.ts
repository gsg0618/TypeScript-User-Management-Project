import {
  addUser,
  listNames,
  findUser,
  deleteUser,
  updateName,
  updateEmail,
} from './store.ts';

addUser('Asha', 'asha@site.com');
addUser('Ben', 'ben@site.com');

console.log(findUser(2)?.name);
console.log(updateName(2, 'Benjamin'));
console.log(updateEmail(2, 'bad-email'));
console.log(deleteUser(1));
console.log(listNames());
