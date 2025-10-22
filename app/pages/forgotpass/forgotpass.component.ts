import { Component, OnInit, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-forgotpass',
  templateUrl: './forgotpass.component.html',
  styleUrls: ['./forgotpass.component.scss']
})
export class ForgotpassComponent {
  showOtpSection = false; // initially false → show email section
  email: string = '';
  otpArray: string[] = ['', '', '', ''];

  // When Send OTP button is clicked
  onSendOtp() {
    this.showOtpSection = true;
  }
onOtpInput(event: any, index: number) {
  const value = event.target.value; // get the actual string
  this.otpArray[index] = value;

  // Optional: move focus automatically
  if (value.length === 1 && index < this.otpArray.length - 1) {
    const nextInput = document.getElementsByName('otp' + (index + 1))[0] as HTMLInputElement;
    nextInput.focus();
  }
}
  // When Submit button is clicked (for OTP)
  onSubmitOtp() {
    alert('OTP submitted: ' + this.otpArray.join(''));
  }
}
