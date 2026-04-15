import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { AppComponent } from './app.component';
import {
  ClientaService,
  CreateClientaPayload,
  LoginClientaPayload,
  LoginClientaResponse,
} from './services/clienta.service';

class ClientaServiceStub {
  postClienta = jasmine.createSpy('postClienta').and.callFake((payload: CreateClientaPayload) =>
    of({
      _id: 'abc123',
      nombre: payload.nombre,
      edad: payload.edad,
      telefono: payload.telefono,
      tecnicaFavorita: payload.tecnicaFavorita,
    }),
  );
  loginClienta = jasmine.createSpy('loginClienta').and.callFake((payload: LoginClientaPayload) =>
    of({
      ok: true,
      message: 'Bienvenida de nuevo, Ana Maria.',
      clienta: {
        _id: 'abc123',
        nombre: 'Ana Maria',
        edad: 28,
        telefono: payload.telefono,
        tecnicaFavorita: 'Polygel',
      },
    } as LoginClientaResponse),
  );
}

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;
  let service: ClientaServiceStub;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: ClientaService, useClass: ClientaServiceStub }],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(ClientaService) as unknown as ClientaServiceStub;
    fixture.detectChanges();
  });

  it('creates the app', () => {
    expect(component).toBeTruthy();
  });

  it('saves a valid profile and opens the welcome state', () => {
    component.onSaved({
      _id: '',
      nombre: 'Ana Maria',
      edad: 28,
      telefono: '3001234567',
      tecnicaFavorita: 'Polygel',
    });

    component.password = 'Secreta123';
    component.password2 = 'Secreta123';

    component.onSavePassword();

    expect(service.postClienta).toHaveBeenCalledWith(
      jasmine.objectContaining({
        nombre: 'Ana Maria',
        edad: 28,
        telefono: '3001234567',
        tecnicaFavorita: 'Polygel',
        password: 'Secreta123',
      }),
    );
    expect(component.showPassword).toBeFalse();
    expect(component.showWelcome).toBeTrue();
    expect(component.savingPwd).toBeFalse();
  });

  it('blocks submit when draft data is invalid before calling backend', () => {
    component.onSaved({
      _id: '',
      nombre: '',
      edad: Number.NaN,
      telefono: '12',
      tecnicaFavorita: '',
    });

    component.password = 'Secreta123';
    component.password2 = 'Secreta123';

    component.onSavePassword();

    expect(service.postClienta).not.toHaveBeenCalled();
    expect(component.showPassword).toBeTrue();
    expect(component.showWelcome).toBeFalse();
    expect(component.validationError).toContain('Ingresa');
  });

  it('returns to the form when the phone is duplicated', fakeAsync(() => {
    component.onSaved({
      _id: '',
      nombre: 'Maria Angel',
      edad: 18,
      telefono: '3001234567',
      tecnicaFavorita: 'Semipermanente',
    });

    component.password = 'Secreta123';
    component.password2 = 'Secreta123';

    service.postClienta.and.returnValue(
      throwError(() => ({ status: 409, error: { message: 'El telefono ya existe' } })),
    );

    const focusSpy = jasmine.createSpy('focus');
    spyOn(document, 'querySelector').and.returnValue({ focus: focusSpy } as unknown as HTMLInputElement);

    component.onSavePassword();
    tick();

    expect(component.showPassword).toBeFalse();
    expect(component.showForm).toBeTrue();
    expect(component.telefonoDuplicado).toBeTrue();
    expect(component.errorTelefonoMsg.toLowerCase()).toContain('registrado');
    expect(component.savingPwd).toBeFalse();
    expect(focusSpy).toHaveBeenCalled();
  }));

  it('opens the login flow and welcomes an existing clienta', () => {
    component.openLogin();
    component.loginTelefono = '300 123 4567';
    component.loginPassword = 'Secreta123';

    component.onLogin();

    expect(service.loginClienta).toHaveBeenCalledWith({
      telefono: '3001234567',
      password: 'Secreta123',
    });
    expect(component.showLogin).toBeFalse();
    expect(component.showWelcome).toBeTrue();
    expect(component.welcomeMessage).toContain('Bienvenida de nuevo');
  });

  it('shows login error when credentials fail', () => {
    component.openLogin();
    component.loginTelefono = '3001234567';
    component.loginPassword = 'Mal1234';

    service.loginClienta.and.returnValue(
      throwError(() => ({ status: 401, error: { message: 'Credenciales invalidas.' } })),
    );

    component.onLogin();

    expect(component.showLogin).toBeTrue();
    expect(component.showWelcome).toBeFalse();
    expect(component.loginError).toBe('Credenciales invalidas.');
    expect(component.loggingIn).toBeFalse();
  });
});
