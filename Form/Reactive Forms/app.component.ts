// // import { Component, OnInit } from '@angular/core';
// // import { FormControl, FormGroup } from '@angular/forms';

// // @Component({
// //   selector: 'app-root',
// //   templateUrl: './app.component.html',
// //   styleUrls: ['./app.component.css']
// // })
// // export class AppComponent implements OnInit {
// //   myForm: FormGroup;

// //   ngOnInit() {
// //     this.myForm = new FormGroup({
// //       name: new FormControl('Sammy'),
// //       email: new FormControl(''),
// //       message: new FormControl('')
// //     });
// //   }

// //   onSubmit(form: FormGroup) {
// //     console.log('Valid?', form.valid); // true or false
// //     console.log('Name', form.value.name);
// //     console.log('Email', form.value.email);
// //     console.log('Message', form.value.message);
// //   }
// // }

// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup } from '@angular/forms';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.css']
// })
// export class AppComponent implements OnInit {
//   myForm: FormGroup;

//   constructor(private fb: FormBuilder) {}

//   ngOnInit() {
//     this.myForm = this.fb.group({
//       name: 'Sammy',
//       email: '',
//       message: ''
//     });
//   }

//   onSubmit(form: FormGroup) {
//     console.log('Valid?', form.valid); // true or false
//     console.log('Name', form.value.name);
//     console.log('Email', form.value.email);
//     console.log('Message', form.value.message);
//   }
// }