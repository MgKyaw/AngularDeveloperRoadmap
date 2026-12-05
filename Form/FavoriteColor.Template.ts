// import {Component, signal} from '@angular/core';
// import {FormsModule} from '@angular/forms';

// @Component({
//   selector: 'app-template-favorite-color',
//   template: ` Favorite Color: <input type="text" [(ngModel)]="favoriteColor" /> `,
//   imports: [FormsModule],
// })
// export class FavoriteColorTemplate {
//   favoriteColor = signal('');
// }

// it('should update the value of the input field', () => {
//   const input = fixture.nativeElement.querySelector('input');
//   const event = createNewEvent('input');

//   input.value = 'Red';
//   input.dispatchEvent(event);

//   expect(fixture.componentInstance.favoriteColorControl.value).toEqual('Red');
// });

// it('should update the value in the control', () => {
//   component.favoriteColorControl.setValue('Blue');

//   const input = fixture.nativeElement.querySelector('input');

//   expect(input.value).toBe('Blue');
// });

// it('should update the favorite color in the component', async () => {
//   const input = fixture.nativeElement.querySelector('input');
//   const event = createNewEvent('input');

//   input.value = 'Red';
//   input.dispatchEvent(event);

//   await fixture.whenStable();

//   expect(component.favoriteColor()).toEqual('Red');
// });

// it('should update the favorite color on the input field', async () => {
//   component.favoriteColor.set('Blue');

//   await fixture.whenStable();

//   const input = fixture.nativeElement.querySelector('input');
//   expect(input.value).toBe('Blue');
// });