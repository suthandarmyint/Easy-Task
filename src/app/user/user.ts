import { Component, signal, computed, Input, input, Output, EventEmitter } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users'
import { type UserObj } from './user.model';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

//Interface is another way to define the type of the object
// interface UserObj {
//   id:  string;
//   avatar: string;
//   name: string;
// }

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  // selectedUser = signal(DUMMY_USERS[randomIndex]);
  // imagePath = computed(() => '/images/' + this.selectedUser(). avatar);
  // @Input({required: true}) id!: string;
  // @Input({required: true}) avatar!: string;
  // @Input({required: true}) name!: string; 

  @Input({required: true}) userObj!: UserObj;
  @Input({required: true}) selected!: boolean;
  @Output() select =  new EventEmitter();

  // avatar = input.required<string>();
  // name = input.required<string>();

  get imagePath() {
    return 'images/' + this.userObj.avatar;
  }

  // imagePath = computed(() => {
  //   return '/images/' + this.avatar();
  // });

  onSelectUser() {
    this.select.emit(this.userObj.id);

  }
}
