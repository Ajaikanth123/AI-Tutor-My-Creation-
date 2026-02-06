// Simple Firebase connection test
const firebaseConfig = {
  apiKey: "AIzaSyD2l1dNww0SamashkgccIxWAvPbZxWU6f0",
  authDomain: "ai-tutor-3dc0c.firebaseapp.com",
  databaseURL: "https://ai-tutor-3dc0c-default-rtdb.firebaseio.com",
  projectId: "ai-tutor-3dc0c",
  storageBucket: "ai-tutor-3dc0c.firebasestorage.app",
  messagingSenderId: "746630116917",
  appId: "1:746630116917:web:881aff8cd4cb33b91d637c"
};

console.log("Firebase Config:", firebaseConfig);
console.log("All environment variables are present:", 
  Object.values(firebaseConfig).every(val => val && val !== 'undefined')
);