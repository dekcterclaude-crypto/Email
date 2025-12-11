import React, { useState } from "react";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

const PhoneLogin = () => {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [verificationId, setVerificationId] = useState(null);
  const [message, setMessage] = useState("");

  const setupRecaptcha = () => {
    window.recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
      'size': 'invisible',
      'callback': (response) => {
        console.log("Recaptcha Verified");
      }
    }, auth);
  };

  const sendCode = () => {
    setupRecaptcha();
    const appVerifier = window.recaptchaVerifier;
    signInWithPhoneNumber(auth, phone, appVerifier)
      .then((confirmationResult) => {
        setVerificationId(confirmationResult.verificationId);
        setMessage("Код отправлен!");
      }).catch((error) => {
        setMessage(error.message);
      });
  };

  const verifyCode = () => {
    const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, code);
    auth.signInWithCredential(credential)
      .then((result) => setMessage("Успешный вход!"))
      .catch((error) => setMessage(error.message));
  };

  return (
    <div>
      <h2>Вход по телефону</h2>
      <input type="tel" placeholder="+996 ХХХ ХХХ ХХХ" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <button onClick={sendCode}>Отправить код</button>
      <div id="recaptcha-container"></div>
      <input type="text" placeholder="Введите код" value={code} onChange={(e) => setCode(e.target.value)} />
      <button onClick={verifyCode}>Подтвердить код</button>
      <p>{message}</p>
    </div>
  );
};

export default PhoneLogin;
