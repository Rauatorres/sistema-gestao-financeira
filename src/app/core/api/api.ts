import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Configs } from './configs';
import { Auth } from './auth';

@Service()
export class Api {
  private httpClient = inject(HttpClient);
  private apiConfigs = inject(Configs);
  private auth = inject(Auth);
  private url = this.apiConfigs.url;
  // private headers = () => {
  //   return new HttpHeaders({
  //     Authorization: 'Bearer ' + this.auth.token || '',
  //   });
  // };

  get<ResponseType>(url: string | undefined) {
    return this.httpClient.get<ResponseType>(this.url + url, {
      // headers: this.headers(),
      withCredentials: true,
    });
  }

  post<ResponseType>(url: string | undefined, body: object) {
    return this.httpClient.post<ResponseType>(this.url + url, body, {
      // headers: this.headers(),
      withCredentials: true,
    });
  }

  delete<ResponseType>(url: string | undefined) {
    return this.httpClient.delete<ResponseType>(this.url + url, {
      // headers: this.headers(),
      withCredentials: true,
    });
  }

  patch<ResponseType>(url: string | undefined, body: object) {
    return this.httpClient.patch<ResponseType>(this.url + url, body, {
      // headers: this.headers(),
      withCredentials: true,
    });
  }
}
