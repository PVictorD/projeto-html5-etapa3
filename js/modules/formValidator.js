// Validação de formulário
export function validarFormulario({ nome, email, senha, cpf }) {
  const erros = {};

  if (!nome || nome.trim().length < 3) {
    erros.nome = "Nome deve ter pelo menos 3 caracteres";
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !regexEmail.test(email)) {
    erros.email = "Email inválido";
  }

  if (!senha || senha.length < 6) {
    erros.senha = "Senha deve ter pelo menos 6 caracteres";
  }

  const cpfNum = cpf.replace(/\D/g, '');
  if (cpfNum.length !== 11 || /^(\d)\1{10}$/.test(cpfNum)) {
    erros.cpf = "CPF inválido";
  } else if (!validateCPF(cpfNum)) {
    erros.cpf = "CPF inválido";
  }

  return erros;
}

function validateCPF(cpf) {
  const digits = cpf.split('').map(Number);
  const base9 = digits.slice(0, 9);

  let sum1 = 0;
  for (let i = 0, weight = 10; i < 9; i++, weight--) sum1 += base9[i] * weight;
  const r1 = sum1 % 11;
  const check1 = (r1 < 2) ? 0 : 11 - r1;

  const base10 = base9.concat([check1]);
  let sum2 = 0;
  for (let i = 0, weight = 11; i < 10; i++, weight--) sum2 += base10[i] * weight;
  const r2 = sum2 % 11;
  const check2 = (r2 < 2) ? 0 : 11 - r2;

  return check1 === digits[9] && check2 === digits[10];
}
