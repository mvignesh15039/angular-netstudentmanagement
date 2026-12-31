import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { stdntmodel } from '../Model/formModel';

@Service()
export class StudentApiservice {
private http=inject(HttpClient);
private apiUrl= `${environment.apiUrl}/Cstd`;

addstd(stddata:stdntmodel){
  return this.http.post(this.apiUrl,stddata);
}

getstd(){
  return this.http.get(`${this.apiUrl}/GetAllStdnts`);

}
getStdbyId(id:number){
  return this.http.get<stdntmodel>(`${this.apiUrl}/GetStdntByID/${id}`);
}

modifystd(stddata:stdntmodel){
  return this.http.patch(`${this.apiUrl}/manualput`,stddata);

}
deletestd(id:number){
    return this.http.delete(`${this.apiUrl}/deleteStndById/${id}`);
}


}
