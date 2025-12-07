import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { RegistrantDocuments } from 'src/models/RegistrantDocuments';

@Injectable({
  providedIn: 'root'
})
export class RegistrantDocumentsService {


  routeUrl = `${environment.baseUrl}/RegistrantDocuments`;
  constructor(public http: HttpClient) { }

  addRegistrantDocuments(registrantDocuments: RegistrantDocuments[]) {
    return this.http.post<RegistrantDocuments[]>(this.routeUrl, registrantDocuments);
  }
}
