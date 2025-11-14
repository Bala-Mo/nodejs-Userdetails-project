import { Pipe, PipeTransform } from '@angular/core';
import { filter } from 'rxjs';

@Pipe({
  name: 'searchfilter'
})
export class SearchfilterPipe implements PipeTransform {
  transform(value: any, filtersearch : string) {
    console.log("****12321 ",value);
    console.log("filtersearch ",filtersearch);
    let users :string[]=[];
    if(!filtersearch || filtersearch == ""){
      console.log("123123123");
      return value;
    }
    
    if(value){
      users = value.filter((user:any)=> user.userName.indexOf(filtersearch)>= 0)
    }
    return users;
  }

//   transform(value: any, filtersearch : string) {
//     console.log("insidefunction ",value);
//     if(value){
//     if((value && value?.length === 0) || filtersearch === '' ){
//       console.log("****123");
//       return value;
//     }
//     let users = [];
//     console.log("234134 ",value);
//     // for(const user of value){
//     //   console.log("inside for loop ", user.userName);
//     //   if(user.userName === filtersearch){
//     //     users.push(user);
//     //   }
//     // }
//     if(filtersearch!=""){
//     users = value.filter((user:any)=> {user.userName.indexOf(filtersearch) >=0 })
//     }
//     else{
//       users= value;
//     }
//     return users;
//   }
// }

}
