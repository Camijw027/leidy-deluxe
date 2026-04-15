import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ClientaService } from '../../services/clienta.service';
import { Clienta } from '../../models/clienta';

@Component({
  selector: 'app-clientas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientas.component.html',
  styleUrls: ['./clientas.component.css'],
})
export class ClientasComponent implements OnInit {
  @Output() back = new EventEmitter<void>();
  @Output() saved = new EventEmitter<Clienta>();

  constructor(public clientaService: ClientaService) {}

  ngOnInit(): void {}

  continuar(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const value = form.value;

    const draft = new Clienta({
      _id: '',
      nombre: String(value.nombre ?? '').trim(),
      edad: value.edad === null || value.edad === undefined || value.edad === '' ? 0 : Number(value.edad),
      telefono: String(value.telefono ?? '').trim(),
      tecnicaFavorita: String(value.tecnicaFavorita ?? '').trim(),
    });

    this.clientaService.selectedClienta = draft;
    this.saved.emit(draft);
  }

  backAndReset(form: NgForm): void {
    form.resetForm({
      nombre: '',
      edad: null,
      telefono: '',
      tecnicaFavorita: '',
    });
    this.clientaService.selectedClienta = new Clienta();
    this.back.emit();
  }
}
