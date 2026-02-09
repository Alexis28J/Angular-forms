import { Routes } from '@angular/router';
import { FormOne } from './components/form-one/form-one';
import { FormTwo } from './components/form-two/form-two';

export const routes: Routes = [
    {path:"", redirectTo: "/form1", pathMatch: "full"},  
    {path: "form1", component: FormOne}, //non ha bisogno di pathMatch perché è un path specifico, non è un redirect
    {path: "form2", component: FormTwo},
    {path: "**", redirectTo: "/form1", pathMatch: "full"}  //il path con le ** deve essere sempre all'ultimo
    //pathmatch full serve a dire che deve essere una corrispondenza esatta, altrimenti se fosse prefix, 
    //ogni volta che si accede a qualsiasi path, verrebbe reindirizzato a form1
];
