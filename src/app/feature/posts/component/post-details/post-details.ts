import { ChangeDetectorRef, Component, inject, Input } from '@angular/core';
import { post } from '../../models/postModel';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Postservice } from '../../service/postservice';
import { Commentservice } from '../../../comments/service/commentservice';
import { Comment } from "../../../comments/component/comment/comment";
import { Commentt } from '../../../comments/model/comment.interface';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-post-details',
  imports: [RouterLink, Comment],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css',
})
export class PostDetails {
@Input() post!:post
postId !: string | null
postdetails:post ={} as post
allcomment:Commentt[]=[]

private activatedRoute = inject(ActivatedRoute)
private postservice = inject(Postservice)
private commentservice = inject(Commentservice)
private cdr = inject(ChangeDetectorRef)

  cancelSubscription : Subscription = new Subscription()


getpostid(){
this.activatedRoute.paramMap.subscribe({
  next:(url)=>{
    this.postId=url.get('id')
  }
})
}

getpostDetails(id:string|null){
this.cancelSubscription = this.postservice.getproductdetails(id).subscribe({
  next:(res)=>{
    this.postdetails=res
    console.log(res);
        this.cdr.detectChanges()

  },
  error:(err)=>{
    console.log('err',err);
    
  }
})

}

getcomments(){
  this.commentservice.getallPosts().subscribe({
    next:(res)=>{
      this.allcomment=res.comments
      console.log('comments' ,res);
        this.cdr.detectChanges()
    }
  })
}

ngOnInit():void{
  this.getcomments()
  this.getpostid()
  this.getpostDetails(this.postId)
}
  ngOnDestroy():void{
    this.cancelSubscription.unsubscribe()
  }
}
