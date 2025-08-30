import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EncryptService {
  private secretKey = environment.secretKey;

  constructor() { }

  encryptData(data: any): string {
    try {
      if (!data) return ''; // Prevent encrypting empty data
      return CryptoJS.AES.encrypt(JSON.stringify(data), this.secretKey).toString();
    } catch (error) {
      console.error('Encryption failed:', error);
      return '';
    }
  }

  decryptData(encryptedData: string): any {
    try {
      if (!encryptedData) return null; // Handle empty input

      const bytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
      const decryptedText = bytes.toString(CryptoJS.enc.Utf8);

      if (!decryptedText) {
        throw new Error('Decryption failed: Empty result');
      }

      // Check if the decrypted text is a valid JSON
      try {
        return JSON.parse(decryptedText);
      } catch (jsonError) {
        throw new Error('Decryption failed: Invalid JSON');
      }
    } catch (error) {
      console.error('Decryption failed:', error);
      return null;
    }
  }
}

// import { Injectable } from '@angular/core';
// import * as CryptoJS from 'crypto-js';
// import { environment } from 'src/environments/environment';

// @Injectable({
//   providedIn: 'root'
// })
// export class EncryptService {

//   private secretKey = environment.secretKey;

//   constructor() { }

//   encryptData(data: any): string {
//     const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(data), this.secretKey).toString();
//     return encryptedData;
//   }

//   decryptData(encryptedData: string): any {
//     const decryptedData = CryptoJS.AES.decrypt(encryptedData, this.secretKey).toString(CryptoJS.enc.Utf8);
//     return JSON.parse(decryptedData);
//   }
// }