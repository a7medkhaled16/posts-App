import { Component, Input } from '@angular/core';
import { post } from '../../models/postModel';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-post',
  imports: [RouterLink],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class Post {
@Input() post!:post
}
