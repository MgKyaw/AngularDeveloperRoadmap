// import { Component, OnInit } from '@angular/core';
// import { ApiService } from '../api.service';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html'
// })
// export class AppComponent implements OnInit {
//   data: any;

//   constructor(private apiService: ApiService) {}

//   ngOnInit() {
//     this.apiService.getData().subscribe({
//       next: (response) => {
//         this.data = response;
//         console.log('Fetched data:', this.data);
//       },
//       error: (err) => {
//         console.error('Error fetching data:', err);
//       }
//     });
//   }
// }

// import { catchError, throwError } from 'rxjs';

// getData(): Observable<any> {
//   return this.http.get('https://api.example.com/data').pipe(
//     catchError(error => {
//       console.error('Error occurred:', error);
//       return throwError(() => error);
//     })
//   );
// }

// export class AppComponent implements OnInit, OnDestroy {
//   private sub: Subscription | undefined;

//   ngOnInit() {
//     this.sub = this.apiService.getData().subscribe(response => {
//       // handle response
//     });
//   }

//   ngOnDestroy() {
//     if (this.sub) {
//       this.sub.unsubscribe();
//     }
//   }
// }