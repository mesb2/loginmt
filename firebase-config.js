// =============================================================================
// firebase-config.js
// -----------------------------------------------------------------------------
// Este é o ÚNICO lugar onde você cola os dados do SEU projeto Firebase.
// As três telas (login, cadastro e painel) importam o "auth" daqui.
// =============================================================================

// 1) Importamos as funções do SDK do Firebase direto da CDN (versão 12.15.0).
//    - initializeApp -> conecta este código ao seu projeto Firebase
//    - getAuth        -> dá acesso ao serviço de Autenticação
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth }       from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

// 2) COLE AQUI a configuração do SEU projeto (veja o Passo 4 do guia).
//    Esses valores você copia do Console do Firebase ao registrar o app web.
//    Observação: a apiKey NÃO é segredo — pode ficar visível no código.
//    A segurança vem das regras e dos domínios autorizados do Firebase.
const firebaseConfig = {
  apiKey: "AIzaSyCqZdORbfs9Rd81e9i3sUlYnTv8q3IHdPo",
  authDomain: "acesso-seguro-turma-b5552.firebaseapp.com",
  projectId: "acesso-seguro-turma-b5552",
  storageBucket: "acesso-seguro-turma-b5552.firebasestorage.app",
  messagingSenderId: "196656785448",
  appId: "1:196656785448:web:233cb7a775c6c602386d1d"
};

// 3) Inicializamos o Firebase e exportamos o "auth" para as telas usarem.
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
