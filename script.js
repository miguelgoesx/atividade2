function entrar() {
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;
  const msg = document.getElementById('msg');

  if (!usuario || !senha) {
    msg.textContent = 'Preencha todos os campos!';
    return;
  }

  if (senha.length !== 6) {
    msg.textContent = 'A senha deve ter exatamente 6 caracteres!';
    return;
  }

  if (usuario !== 'miguel') {
    msg.textContent = 'Usuário não existe!';
    return;
  }

  if (senha !== '123456') {
    msg.textContent = 'Senha incorreta!';
    return;
  }

  document.getElementById('login-box').classList.add('escondido');
  document.getElementById('sucesso').classList.remove('escondido');
}