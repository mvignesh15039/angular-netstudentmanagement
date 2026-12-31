import { Component, inject } from '@angular/core';
import { CommonForm } from '../CommonForm/CommonForm';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [CommonForm],
  selector: 'app-delete',
  styleUrl: './delete.css',
  templateUrl: './delete.html',
})
export class Delete {
    private route=inject(ActivatedRoute)
  id = Number(this.route.snapshot.paramMap.get('id'));
}
