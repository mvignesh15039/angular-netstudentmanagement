import { Component, inject, input, signal } from '@angular/core';
import { form, FormField, max, maxLength, min, minLength, required } from '@angular/forms/signals';
import { stdntmodel } from '../../Model/formModel';
import { JsonPipe, TitleCasePipe } from '@angular/common';
import { StudentApiservice } from '../../services/student-apiservice';


@Component({
  imports: [FormField,JsonPipe,TitleCasePipe],
  selector: 'app-CommonForm',
  styleUrl: './CommonForm.css',
  templateUrl: './CommonForm.html',
})
export class CommonForm {
studentId = input<number>();

    ngOnInit() {
    const id = this.studentId();
    if (id) {
      this.getStdbyIdapiservicecall(id);
    }
  }


btntext= input.required<string>();

_modelobj=signal<stdntmodel>({
    id:null,
    name : '',
    standard:null,
    phonenumber:''
});

_form=form(this._modelobj,(schemapath)=>{
  required(schemapath.name,{message:"name required"}),
  required(schemapath.standard,{message:"standard required"}),
      min(schemapath.standard, 1, { message: 'Standard must be between 1 and 12' });
  max(schemapath.standard, 12, { message: 'Standard must be between 1 and 12' });
    required(schemapath.phonenumber,{message:"phone required"}),
    minLength(schemapath.phonenumber,10,{message:"phone minimum 10 numbers"}),
    maxLength(schemapath.phonenumber, 10, { message: 'Maximum 10 characters allowed' });

});

private _StudentApiservice=inject(StudentApiservice)

Apicallmethod(event:Event){
  event.preventDefault();

  switch(this.btntext()){
    case 'save': this.addStdapiservicecall();break;
    case 'modify': this.modifyStdapiservicecall();break;
    case 'delete': this.deleteStdapiservicecall();break;

  }
}

addStdapiservicecall(){
   this._StudentApiservice.addstd(this._modelobj()).subscribe({
  next:(res)=>{
       alert("success");
       this.clearForm();
  },
error: (err) => {
  console.error(err);
  alert(`${err.status}: ${err.message}`);
}
 })
}

getStdbyIdapiservicecall(id:number){
    this._StudentApiservice.getStdbyId(id).subscribe({
  next:(res)=>{
        this._modelobj.set(res);
  },
error: (err) => {
  console.error(err);
  alert(`${err.status}: ${err.message}`);
}
 })
}


modifyStdapiservicecall(){
   this._StudentApiservice.modifystd(this._modelobj()).subscribe({
  next:(res)=>{
       alert("success");
       this.clearForm();
  },
error: (err) => {
  console.error(err);
  alert(`${err.status}: ${err.message}`);
}
 })
}

deleteStdapiservicecall(){
  const id = this.studentId();
    if (id){
  this._StudentApiservice.deletestd(id).subscribe({
  next:(res)=>{
       alert("success");
       this.clearForm();
  },
error: (err) => {
  console.error(err);
  alert(`${err.status}: ${err.message}`);
}
 })
    }
 
}



clearForm() {
  this._modelobj.set({ id:null,name: '', standard: null, phonenumber: '' });
  this._form().reset();
}

maxlengthchecker(event:KeyboardEvent,max:number){
const input = event.target as HTMLInputElement;
  const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];

  if (allowedKeys.includes(event.key) || event.ctrlKey || event.metaKey) {
    return;
  }

  if (!/^[0-9]$/.test(event.key) || input.value.length >= max) {
    event.preventDefault();
  }
}
}


