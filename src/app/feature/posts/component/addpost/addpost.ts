import { Component } from '@angular/core';

@Component({
  selector: 'app-addpost',
  imports: [],
  templateUrl: './addpost.html',
  styleUrl: './addpost.css',
})
export class Addpost {
submited(){
  window.alert('Your Post published sucssefully')
}
}
