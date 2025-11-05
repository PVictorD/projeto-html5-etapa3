const { createApp } = Vue;

createApp({
  data() {
    return {
      mensagem: "Bem-vindo ao Projeto!",
      projetos: [
        { id: 1, titulo: "Sorrisos que transformam", descricao: "Levar alegria e esperança a comunidades carentes.", imagem: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800" },
        { id: 2, titulo: "Conexões do bem", descricao: "Promover integração e empatia entre jovens e voluntários.", imagem: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800" },
        { id: 3, titulo: "Mãos unidas pelo futuro", descricao: "Ações colaborativas para o meio ambiente e bem-estar social.", imagem: "https://stakeholders.com.pe/wp-content/uploads/2018/01/sin-titulo-2-1-1.jpg" }
      ],
      // Cadastro
      nome: '',
      email: '',
      senha: '',
      cpf: '',
      erros: {},
      mensagemSucesso: ''
    }
  },
  watch: {
    cpf(newVal) {
      // Máscara CPF automática
      let v = newVal.replace(/\D/g, '');
      if (v.length > 3) v = v.replace(/(\d{3})(\d)/, '$1.$2');
      if (v.length > 6) v = v.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
      if (v.length > 9) v = v.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d{1,2})$/, '$1.$2.$3-$4');
      this.cpf = v;
    }
  },
  methods: {
    submitForm() {
      this.erros = {};
      if (!this.nome || this.nome.trim().length < 3) this.erros.nome = "Nome deve ter pelo menos 3 caracteres";
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!this.email || !regexEmail.test(this.email)) this.erros.email = "Email inválido";
      if (!this.senha || this.senha.length < 6) this.erros.senha = "Senha deve ter pelo menos 6 caracteres";
      const cpfNum = this.cpf.replace(/\D/g, '');
      if (!this.validarCPF(cpfNum)) this.erros.cpf = "CPF inválido";

      if (Object.keys(this.erros).length === 0) {
        this.mensagemSucesso = `Usuário ${this.nome} cadastrado com sucesso!`;
        this.nome = '';
        this.email = '';
        this.senha = '';
        this.cpf = '';
      } else {
        this.mensagemSucesso = '';
      }
    },
    validarCPF(cpf) {
      if (!cpf || cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
      const digits = cpf.split('').map(Number);
      let sum = 0;
      for (let i = 0; i < 9; i++) sum += digits[i] * (10 - i);
      let check1 = sum % 11 < 2 ? 0 : 11 - (sum % 11);
      if (check1 !== digits[9]) return false;
      sum = 0;
      for (let i = 0; i < 10; i++) sum += digits[i] * (11 - i);
      let check2 = sum % 11 < 2 ? 0 : 11 - (sum % 11);
      return check2 === digits[10];
    }
  },
  mounted() {
    // Menu Hamburger
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.menu');
    hamburger.addEventListener('click', () => {
      menu.classList.toggle('menu-active');
      hamburger.classList.toggle('is-active');
    });
  }
}).mount('#app');
