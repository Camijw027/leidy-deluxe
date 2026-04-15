import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ClientaService } from './clienta.service';

describe('ClientaService', () => {
  let service: ClientaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule], // <- da _HttpClient de pruebas
    });
    service = TestBed.inject(ClientaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
