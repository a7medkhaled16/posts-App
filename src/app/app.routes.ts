import { Routes } from '@angular/router';
import { PostsList } from './feature/posts/component/posts-list/posts-list';
import { Post } from './feature/posts/component/post/post';
import { PostDetails } from './feature/posts/component/post-details/post-details';
import { Addpost } from './feature/posts/component/addpost/addpost';

export const routes: Routes = [
 { path: '', redirectTo: 'postlist', pathMatch: 'full' },
  { path: 'postlist', component: PostsList },
  { path: 'postdetails/:id', component: PostDetails } ,
  { path: 'newPost', component: Addpost } 

];
