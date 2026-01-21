import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Postservice {
  constructor(private http:HttpClient){}

  getallPosts() :Observable<any>{
   return this.http.get('https://dummyjson.com/posts')
  }
   getproductdetails(id:string | null): Observable<any>{
    return this.http.get(`https://dummyjson.com/posts/${id}`)
  }

  creatPost(post:{ title: string; body: string }):Observable<any>{
    return this.http.post('https://dummyjson.com/posts/add',{
    ...post,
    userId: 1
    })
  }
}
