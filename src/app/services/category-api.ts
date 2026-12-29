import { Injectable, signal } from "@angular/core";
import { of } from "rxjs";

@Injectable({
    providedIn:'root',
})
export class CategoryApi{
    private categories =['all','electronics' , 'fashion' , 'accessories','home','sports' , 'books'];

getCategories(){
    return of(this.categories);
}


}