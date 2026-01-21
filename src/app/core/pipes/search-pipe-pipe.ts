import { Pipe, PipeTransform } from '@angular/core';
import { post } from '../../feature/posts/models/postModel';

@Pipe({
  name: 'searchPipe',
})
export class SearchPipePipe implements PipeTransform {

  transform(products:post[], searshTerm:string) {
    return products.filter((item)=>item.title.toLocaleLowerCase().includes(searshTerm.toLocaleLowerCase()));
  }

}
