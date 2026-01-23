import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'postlist',
    pathMatch: 'full',
  },
  {
    path: 'postlist',
    loadComponent: () =>
      import('./feature/posts/component/posts-list/posts-list')
        .then(m => m.PostsList),
  },
  {
    path: 'postdetails/:id',
    loadComponent: () =>
      import('./feature/posts/component/post-details/post-details')
        .then(m => m.PostDetails),
  },
  {
    path: 'newPost',
    loadComponent: () =>
      import('./feature/posts/component/addpost/addpost')
        .then(m => m.Addpost),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./core/not-found/not-found')
        .then(m => m.NotFound),
  },
];
