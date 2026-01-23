import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Postservice } from '../../service/postservice';
import { Post } from "../post/post";
import { FormsModule } from '@angular/forms';
import { SearchPipePipe } from '../../../../core/pipes/search-pipe-pipe';
import { post } from '../../models/postModel';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-posts-list',
  imports: [Post,FormsModule,SearchPipePipe],
  templateUrl: './posts-list.html',
  styleUrl: './posts-list.css',
})
export class PostsList {

  postList: post[] = []
  searchTerm:string=''
  cancelSubscription : Subscription = new Subscription()

  private postservice = inject(Postservice)
  private cdr = inject(ChangeDetectorRef)

  getallposts(){
    this.cancelSubscription = this.postservice.getallPosts().subscribe({
      next:(res)=>{
       this.postList=res.posts
        console.log('listtt',this.postList);
        this.cdr.detectChanges()
      },
       error:(err)=>{
      console.error('Error:', err); 
    }
    })
  }

  ngOnInit():void{
  this.getallposts()
  
  }

  ngOnDestroy():void{
    this.cancelSubscription.unsubscribe()
  }

}
