export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {};

  if (!name.trim()) errors.name = 'Informe seu nome.';

  if (!email.trim()) errors.email = 'Informe seu e-mail.';
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'E-mail inválido.';

  if (!password) errors.password = 'Informe uma senha.';
  else if (password.length < 8) errors.password = 'A senha deve ter ao menos 8 caracteres.';

  if (confirmPassword !== password) errors.confirmPassword = 'As senhas não conferem.';

  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Informe seu e-mail.';
  if (!password) errors.password = 'Informe sua senha.';
  return errors;
}