import { Component, inject } from '@angular/core';
import { CommonForm } from '../CommonForm/CommonForm';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [CommonForm],
  selector: 'app-modify',
  styleUrl: './modify.css',
  templateUrl: './modify.html',
})
export class Modify {
  private route=inject(ActivatedRoute)
  id = Number(this.route.snapshot.paramMap.get('id'));
}
