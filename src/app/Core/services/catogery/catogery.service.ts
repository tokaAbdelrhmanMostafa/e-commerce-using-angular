import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { baseUrl } from '../../contant/base';

@Injectable({
  providedIn: 'root'
})
export class CatogeryService {

  constructor(private  http:HttpClient) { }
  getAllCatogery() {
    return this.http.get(`${baseUrl.baseUrl}/categories`);
  }
}
