import { ChangeDetectorRef, Component, inject, Input } from '@angular/core';
import { post } from '../../models/postModel';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Postservice } from '../../service/postservice';

@Component({
  selector: 'app-post-details',
  imports: [RouterLink],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css',
})
export class PostDetails {
@Input() post!:post
postId !: string | null
postdetails:post ={} as post

private activatedRoute = inject(ActivatedRoute)
private postservice = inject(Postservice)
private cdr = inject(ChangeDetectorRef)


getpostid(){
this.activatedRoute.paramMap.subscribe({
  next:(url)=>{
    this.postId=url.get('id')
  }
})
}

getpostDetails(id:string|null){
this.postservice.getproductdetails(id).subscribe({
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

ngOnInit(){
  this.getpostid()
  this.getpostDetails(this.postId)
}
}
