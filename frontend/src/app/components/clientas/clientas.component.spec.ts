import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

// ⬇️ Ajusta estas rutas a las reales en tu proyecto
import { ClientasComponent } from './clientas.component';      // si tu componente se llama distinto, cambia el import
import { ClientaService } from '../../services/clienta.service'; // ajusta la ruta al servicio

xdescribe('ClientasComponent', () => {
  let fixture: ComponentFixture<ClientasComponent>;
  let comp: ClientasComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // ⚠️ Si tu componente es STANDALONE (mira si tiene `standalone: true`):
      imports: [ClientasComponent, HttpClientTestingModule],

      // ❌ Si NO es standalone, usa en cambio:
      // declarations: [ClientasComponent],
      // imports: [HttpClientTestingModule],

      providers: [ClientaService],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientasComponent);
    comp = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(comp).toBeTruthy();
  });
});
