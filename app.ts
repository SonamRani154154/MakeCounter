import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('make-Counter');

 count=0

 handleIncrement() {
  this.count=this.count+1;
 }
  handleDecrement() {
    if(this.count> 0) {
    this.count=this.count-1;
  }
else{
  this.count=0;
}
}

  handeReset() {
    this.count=0;}
// handleCounter{}

}
