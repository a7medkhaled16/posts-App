import { Component, Input, input } from '@angular/core';
import { Commentt } from '../../model/comment.interface';

@Component({
  selector: 'app-comment',
  imports: [],
  templateUrl: './comment.html',
  styleUrl: './comment.css',
})
export class Comment {
@Input() comment!:Commentt
}
