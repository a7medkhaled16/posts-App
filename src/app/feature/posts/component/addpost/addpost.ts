import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Postservice } from '../../service/postservice';
import { Router } from '@angular/router';
import { Validation } from "../../../../core/validation/validation";

@Component({
  selector: 'app-addpost',
  imports: [ReactiveFormsModule, Validation],
  templateUrl: './addpost.html',
  styleUrl: './addpost.css',
})
export class Addpost {


  postform!:FormGroup
  success=false

  private fb = inject(FormBuilder)
  private postservce = inject(Postservice)
  private router = inject(Router)


  formInit(){
    this.postform=this.fb.group({
    title: ['',[Validators.required,Validators.minLength(10)]],
    body: ['',[Validators.required,Validators.minLength(10)]],
    })
  }

submited(){

  if (this.postform.invalid) {
      this.postform.markAllAsTouched();
      return;
    }


    this.postservce.creatPost(this.postform.value).subscribe({
      next:(res)=>{
        this.success=true
         window.alert('Your Post published sucssefully')
        this.router.navigate(['/postlist'])
      },
      error:(err)=>{
        console.log('erroe',err);
      }
    })


}

ngOnInit(){
  this.formInit()
}
}
