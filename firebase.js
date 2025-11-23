// Carrega Firebase (VERSÃO COMPATÍVEL COM GITHUB PAGES)
document.write('<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js"></script>');
document.write('<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-database.js"></script>');

// Sua configuração
const firebaseConfig = {
    apiKey: "AIz…", 
    authDomain: "horarios-eetepa.firebaseapp.com",
    databaseURL: "https://horarios-eetepa-default-rtdb.firebaseio.com",
    projectId: "horarios-eetepa",
    storageBucket: "horarios-eetepa.appspot.com",
    messagingSenderId: "352520635460",
    appId: "1:352520635460:web:e5277a...seded11"
};

// Inicializa Firebase depois que scripts carregarem
window.addEventListener("load", () => {
    firebase.initializeApp(firebaseConfig);
    window.db = firebase.database();
    console.log("🔥 Firebase carregado com sucesso");
});