import CryptoJS from 'crypto-js';

const secretKey = import.meta.env.VITE_SECRET_KEY

const encryptData = data => {
    const result = CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();
    return result.replace(/\//g, '---');
}

const decryptData = encryptedData => {
    const bytes = CryptoJS.AES.decrypt(String(encryptedData).replace(/---/g, '/'), secretKey);
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
}


export { encryptData, decryptData };

