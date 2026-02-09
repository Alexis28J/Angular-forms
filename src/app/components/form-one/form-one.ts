import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-one',
  imports: [ReactiveFormsModule],
  templateUrl: './form-one.html',
  styleUrl: './form-one.scss',
})
export class FormOne {

  // profileForm = new FormGroup({ 
  //   name: new FormControl("Pippo"),
  //   surname: new FormControl('De Pippis'),
  //   adress: new FormGroup({
  //     city: new FormControl('Topolina'),
  //     street: new FormControl('Corso Perrone'),
  //     number: new FormControl(12)
  //   })
  // })

//usiamo la sintassi del form builder perché il codice non sia così 'corposo'
 fb = inject(FormBuilder);

 profileForm = this.fb.group({
  name: ['Paperone', Validators.required],
  surname: ['De Paperis', Validators.maxLength(4)],  
  adress: this.fb.group({
    city: ['Paperopoli'],
    street: ['Via delle Oche'],
    number: [12]
  })
 })


  //name = new FormControl("pippo");

//   look() {
//   //console.log('Ecco il nome', this.name);
//   console.log('Ecco il gruppo', this.profileForm);
// }

submit() {
//console.log(this.profileForm.value);
//console.log(this.profileForm);
console.log(this.profileForm.status);  //mi printa INVALID perché il campo surname ha un max length di 4 caratteri e io ne ho messi 10
}

}
