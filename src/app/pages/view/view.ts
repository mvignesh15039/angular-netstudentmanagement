import { Component, inject, signal } from '@angular/core';
import { StudentApiservice } from '../../services/student-apiservice';
import { stdntmodel } from '../../Model/formModel';
import { RomanNumeralPipe } from '../../pipes/roman-numeral-pipe';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  imports: [RomanNumeralPipe, RouterLink,TitleCasePipe],
  selector: 'app-view',
  styleUrl: './view.css',
  templateUrl: './view.html',
})




export class View {
  private _StudentApiservice=inject(StudentApiservice)
  stdlst = signal<stdntmodel[]>([]);
  
  constructor(){

   this._StudentApiservice.getstd().subscribe({
  next:(res)=>{
    this.stdlst.set(res as stdntmodel[]);
  },
  error: (err) => {
    console.error(err);
    alert(`${err.status}: ${err.message}`);
  }
 })
}


}
