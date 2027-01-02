// import {Component} from '@angular/core';
// import {FormArray, FormControl, ReactiveFormsModule} from '@angular/forms';

// @Component({
//   selector: 'form-array-example',
//   imports: [ReactiveFormsModule],
//   template: `
//     <form [formArray]="form">
//       @for (control of form.controls; track $index) {
//         <input [formControlName]="$index" />
//       }
//     </form>
//   `,
// })
// export class FormArrayExampleComponent {
//   controls = [new FormControl('fish'), new FormControl('cat'), new FormControl('dog')];

//   form = new FormArray(this.controls);
// }