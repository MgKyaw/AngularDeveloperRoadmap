
// form = new FormGroup({
//   email: new FormControl<string | null>("", {
//     validators: [Validators.required, Validators.email],
//     nonNullable: true
//   }),
//   password: new FormControl<string | null>("",
//     {
//       validators: [Validators.required, Validators.minLength(8)]
//     }),
// });

// form = this.fb.group({
//   email: this.fb.nonNullable.control("", {
//     validators: [Validators.required, Validators.email],
//   }),
//   password: ['', [Validators.required, Validators.minLength(8)]]
// });

// reset() {

//   this.form.reset();

//   console.log(this.form.value);

// }