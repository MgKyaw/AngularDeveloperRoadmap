// import {Component} from '@angular/core';
// import {FormGroup, FormControl, ReactiveFormsModule} from '@angular/forms';
// import {FormBuilder, ReactiveFormsModule} from '@angular/forms';

// @Component({
//   selector: 'app-profile-editor',
//   templateUrl: './profile-editor.component.html',
//   styleUrls: ['./profile-editor.component.css'],
//   imports: [ReactiveFormsModule],
// })
// export class ProfileEditorComponent {
//   profileForm = new FormGroup({
//     firstName: new FormControl(''),
//     lastName: new FormControl(''),
//     address: new FormGroup({
//       street: new FormControl(''),
//       city: new FormControl(''),
//       state: new FormControl(''),
//       zip: new FormControl(''),
//     }),
//   });
// }

// updateProfile() {
//   this.profileForm.patchValue({
//     firstName: 'Nancy',
//     address: {
//       street: '123 Drew Street',
//     },
//   });
// }

// private formBuilder = inject(FormBuilder);

// profileForm = this.formBuilder.group({
//   firstName: [''],
//   lastName: [''],
//   address: this.formBuilder.group({
//     street: [''],
//     city: [''],
//     state: [''],
//     zip: [''],
//   }),
// });

// profileForm = new FormGroup({
//   firstName: new FormControl(''),
//   lastName: new FormControl(''),
//   address: new FormGroup({
//     street: new FormControl(''),
//     city: new FormControl(''),
//     state: new FormControl(''),
//     zip: new FormControl(''),
//   }),
// });

// profileForm = this.formBuilder.group({
//   firstName: [''],
//   lastName: [''],
//   address: this.formBuilder.group({
//     street: [''],
//     city: [''],
//     state: [''],
//     zip: [''],
//   }),
// });

// import {ChangeDetectorRef, Component, inject} from '@angular/core';
// import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

// @Component({/* ... */})
// export class ProfileEditor {
//   private readonly cdr = inject(ChangeDetectorRef);

//   constructor() {
//     this.profileForm.valueChanges
//       .pipe(takeUntilDestroyed())
//       .subscribe(() => this.cdr.markForCheck());
//   }
// }