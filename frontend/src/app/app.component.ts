import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { ClientasComponent } from './components/clientas/clientas.component';
import { Clienta } from './models/clienta';
import {
  ClientaService,
  CreateClientaPayload,
  LoginClientaPayload,
} from './services/clienta.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ClientasComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  showForm = false;
  showPassword = false;
  showWelcome = false;
  showLogin = false;

  lastClienta: Clienta | null = null;
  telefonoDuplicado = false;
  errorTelefonoMsg = '';
  welcomeMessage = 'Tu perfil quedo listo. Ya puedes continuar con una experiencia mas rapida y personalizada.';

  password = '';
  password2 = '';
  savingPwd = false;
  validationError: string | null = null;
  loginTelefono = '';
  loginPassword = '';
  loginError: string | null = null;
  loggingIn = false;

  constructor(public clientaService: ClientaService) {}

  openForm(prefill?: Clienta): void {
    this.showWelcome = false;
    this.showLogin = false;
    this.telefonoDuplicado = false;
    this.errorTelefonoMsg = '';
    this.showPassword = false;
    this.validationError = null;
    this.loginError = null;

    this.clientaService.selectedClienta = prefill
      ? new Clienta({
          _id: prefill._id ?? '',
          nombre: prefill.nombre ?? '',
          edad: Number(prefill.edad) || 0,
          telefono: prefill.telefono ?? '',
          tecnicaFavorita: prefill.tecnicaFavorita ?? '',
        })
      : new Clienta();

    this.showForm = true;

    setTimeout(() => {
      document.getElementById('form-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }

  closeForm(): void {
    this.showForm = false;
  }

  openLogin(): void {
    this.showForm = false;
    this.showPassword = false;
    this.showWelcome = false;
    this.showLogin = true;
    this.validationError = null;
    this.telefonoDuplicado = false;
    this.errorTelefonoMsg = '';
    this.loginError = null;
    this.loginPassword = '';

    setTimeout(() => {
      document.getElementById('login-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }

  closeLogin(): void {
    this.showLogin = false;
    this.loginError = null;
  }

  onSaved(clienta: Clienta): void {
    this.lastClienta = clienta;
    this.showForm = false;
    this.showLogin = false;
    this.showPassword = true;
    this.showWelcome = false;
    this.validationError = null;

    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0);
  }

  private normalizeTelefono(raw: unknown): string {
    return String(raw ?? '').replace(/\D/g, '');
  }

  private validateDraft(draft: Clienta | null): { ok: boolean; msg?: string } {
    if (!draft) {
      return { ok: false, msg: 'Faltan datos del perfil.' };
    }

    const nombre = String(draft.nombre ?? '').trim();
    const edadNum = typeof draft.edad === 'number' ? draft.edad : Number(String(draft.edad ?? ''));
    const telefono = this.normalizeTelefono(draft.telefono);
    const tecnica = String(draft.tecnicaFavorita ?? '').trim();

    if (nombre.length < 2) {
      return { ok: false, msg: 'Ingresa un nombre valido.' };
    }

    if (!Number.isFinite(edadNum) || edadNum < 0) {
      return { ok: false, msg: 'Ingresa una edad valida.' };
    }

    if (telefono.length < 7 || telefono.length > 15) {
      return { ok: false, msg: 'Ingresa un telefono valido.' };
    }

    if (!tecnica) {
      return { ok: false, msg: 'Selecciona una tecnica favorita.' };
    }

    return { ok: true };
  }

  onLogin(): void {
    this.loginError = null;

    const payload: LoginClientaPayload = {
      telefono: this.normalizeTelefono(this.loginTelefono),
      password: this.loginPassword,
    };

    if (payload.telefono.length < 7 || payload.telefono.length > 15) {
      this.loginError = 'Ingresa un telefono valido para continuar.';
      return;
    }

    if (payload.password.length < 6) {
      this.loginError = 'La contrasena debe tener al menos 6 caracteres.';
      return;
    }

    this.loggingIn = true;

    this.clientaService
      .loginClienta(payload)
      .pipe(
        finalize(() => {
          this.loggingIn = false;
        }),
      )
      .subscribe({
        next: (response) => {
          this.lastClienta = response.clienta;
          this.welcomeMessage =
            response.message || 'Bienvenida de nuevo. Tu perfil ya esta listo para seguir.';
          this.loginPassword = '';
          this.loginError = null;
          this.showLogin = false;
          this.showWelcome = true;
        },
        error: (error) => {
          this.loginError = error?.error?.message || 'No fue posible iniciar sesion.';
        },
      });
  }

  onSavePassword(): void {
    if (!this.lastClienta) {
      return;
    }

    this.validationError = null;
    this.telefonoDuplicado = false;
    this.errorTelefonoMsg = '';

    if (!this.password || !this.password2 || this.password !== this.password2) {
      this.validationError = 'Las contrasenas no coinciden.';
      return;
    }

    const check = this.validateDraft(this.lastClienta);
    if (!check.ok) {
      this.validationError = check.msg || 'Hay datos invalidos en el formulario.';
      return;
    }

    this.savingPwd = true;

    const payload: CreateClientaPayload = {
      nombre: String(this.lastClienta.nombre ?? '').trim(),
      edad:
        typeof this.lastClienta.edad === 'number'
          ? this.lastClienta.edad
          : Number(this.lastClienta.edad),
      telefono: this.normalizeTelefono(this.lastClienta.telefono),
      tecnicaFavorita: String(this.lastClienta.tecnicaFavorita ?? '').trim(),
      _id: this.lastClienta._id ?? '',
      password: this.password,
    };

    this.clientaService
      .postClienta(payload)
      .pipe(
        finalize(() => {
          this.savingPwd = false;
        }),
      )
      .subscribe({
        next: (saved) => {
          this.password = '';
          this.password2 = '';
          this.welcomeMessage =
            'Tu perfil quedo listo. Ya puedes continuar con una experiencia mas rapida y personalizada.';
          this.showPassword = false;
          this.showWelcome = true;
          this.lastClienta = saved;
          this.telefonoDuplicado = false;
          this.errorTelefonoMsg = '';
        },
        error: (error) => {
          const status = error?.status;
          const msg = typeof error === 'string' ? error : error?.error?.message || '';

          if (status === 409 || /telefono.*existe/i.test(msg)) {
            this.showPassword = false;
            this.showForm = true;
            this.telefonoDuplicado = true;
            this.errorTelefonoMsg = 'Ese numero de celular ya esta registrado.';

            setTimeout(() => {
              (document.querySelector('input[name="telefono"]') as HTMLInputElement | null)?.focus();
            }, 0);
            return;
          }

          this.validationError = msg || 'No fue posible crear el perfil.';
        },
      });
  }

  editProfile(): void {
    if (this.lastClienta) {
      this.openForm(this.lastClienta);
    }
  }

  closeWelcome(): void {
    this.showWelcome = false;
    this.welcomeMessage =
      'Tu perfil quedo listo. Ya puedes continuar con una experiencia mas rapida y personalizada.';
  }
}
