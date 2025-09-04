import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

interface UnsplashResponse {
  urls: {
      regular: string;
  }
}

@Injectable({
  providedIn: 'root'
})

export class WsserviceService {

  constructor(private http: HttpClient) { }
  public search(term: string){
    return this.http.get('https://en.wikipedia.org/w/api.php',{
      params:{
        action:'query',
        format:'json',
        list: 'search',
        utf8:'1',
        srsearch:term,
        origin:'*'
      }
    })
  }

  public getPhoto(){
    return this.http.get<UnsplashResponse> ('https://api.unsplash.com/photos/random', {
      headers: {
        Authorization : 'Client-ID MyhaX1V19WRP_fTO4CCwygV7ygL6O_pupf4oNPkvy_8'
      }
    })
  }


}
