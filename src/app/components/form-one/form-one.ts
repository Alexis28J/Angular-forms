import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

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
    number: [12, [Validators.required, Validators.min(1)]]   //Validators.min(1) indica che il numero non deve essere negativo
  }),
  aliases: this.fb.array([
    this.fb.control(''),  //creo un form array che contiene dei form control, in questo caso è un array di stringhe
    this.fb.control('')  //.control è un metodo del form builder che crea un form control, in questo caso è un form control di tipo stringa
  ]),
  children: this.fb.array([]),
 })


  //name = new FormControl("pippo");

//   look() {
//   //console.log('Ecco il nome', this.name);
//   console.log('Ecco il gruppo', this.profileForm);
// }

submit() {
//console.log(this.profileForm.value);
console.log(this.profileForm);
//console.log(this.profileForm.status);  //mi printa INVALID perché il campo surname ha un max length di 4 caratteri e io ne ho messi 10
}

getAliases(){
  return this.profileForm.get('aliases') as FormArray;
}

addAlias() {
  //this.getAliases().controls.push(this.fb.control(''));  
  //.controls è un array di form control, quindi posso usare il metodo push per aggiungere un nuovo form control all'array, in questo caso è un form control di tipo stringa
   this.getAliases().push(this.fb.control(''));  
}

removeAlias(index: number) {
   this.getAliases().removeAt(index);
   //console.log(index, this.getAliases().controls);
}

  getChildren() {
    return this.profileForm.get('children') as FormArray; 
  }

  addChild() {
    const group = this.fb.group({
      name: [''],
      surname: [''],
      age:[0]
    })
    this.getChildren().push(group);
  }

  removeChild(index: number) {
    this.getChildren().removeAt(index);
  }

}
