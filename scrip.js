// Validação do formulário de contato
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario');
    const mensagemConfirmacao = document.getElementById('mensagem-confirmacao');
    const botaoEnviar = document.getElementById('botao-enviar');

    formulario.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar campos
        const nomeValido = validarNome();
        const emailValido = validarEmail();
        const mensagemValida = validarMensagem();
        
        if (nomeValido && emailValido && mensagemValida) {
            // Simular envio
            simularEnvio();
        }
    });

    // Validação em tempo real
    document.getElementById('nome').addEventListener('input', validarNome);
    document.getElementById('email').addEventListener('input', validarEmail);
    document.getElementById('mensagem').addEventListener('input', validarMensagem);

    function validarNome() {
        const nome = document.getElementById('nome');
        const erroNome = document.getElementById('erro-nome');
        const valor = nome.value.trim();

        if (valor === '') {
            mostrarErro(nome, erroNome, 'Por favor, preencha seu nome.');
            return false;
        } else if (valor.length < 2) {
            mostrarErro(nome, erroNome, 'O nome deve ter pelo menos 2 caracteres.');
            return false;
        } else {
            limparErro(nome, erroNome);
            return true;
        }
    }

    function validarEmail() {
        const email = document.getElementById('email');
        const erroEmail = document.getElementById('erro-email');
        const valor = email.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (valor === '') {
            mostrarErro(email, erroEmail, 'Por favor, preencha seu e-mail.');
            return false;
        } else if (!emailRegex.test(valor)) {
            mostrarErro(email, erroEmail, 'Por favor, insira um e-mail válido.');
            return false;
        } else {
            limparErro(email, erroEmail);
            return true;
        }
    }

    function validarMensagem() {
        const mensagem = document.getElementById('mensagem');
        const erroMensagem = document.getElementById('erro-mensagem');
        const valor = mensagem.value.trim();

        if (valor === '') {
            mostrarErro(mensagem, erroMensagem, 'Por favor, escreva sua mensagem.');
            return false;
        } else if (valor.length < 10) {
            mostrarErro(mensagem, erroMensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
            return false;
        } else {
            limparErro(mensagem, erroMensagem);
            return true;
        }
    }

    function mostrarErro(campo, elementoErro, mensagem) {
        campo.classList.add('erro');
        elementoErro.textContent = mensagem;
    }

    function limparErro(campo, elementoErro) {
        campo.classList.remove('erro');
        elementoErro.textContent = '';
    }

    function simularEnvio() {
        // Mostrar loading
        const textoBotao = document.querySelector('.texto-botao');
        const loadingBotao = document.querySelector('.loading-botao');
        
        textoBotao.style.display = 'none';
        loadingBotao.style.display = 'inline';
        botaoEnviar.disabled = true;

        // Simular processamento
        setTimeout(() => {
            // Limpar formulário
            formulario.reset();
            
            // Mostrar mensagem de confirmação
            mensagemConfirmacao.classList.add('mostrar');
            
            // Restaurar botão
            textoBotao.style.display = 'inline';
            loadingBotao.style.display = 'none';
            botaoEnviar.disabled = false;
            
            // Esconder mensagem após 5 segundos
            setTimeout(() => {
                mensagemConfirmacao.classList.remove('mostrar');
            }, 5000);
            
            // Log no console (para demonstração)
            console.log('Formulário enviado com sucesso!');
            console.log('Nome:', document.getElementById('nome').value);
            console.log('Email:', document.getElementById('email').value);
            console.log('Mensagem:', document.getElementById('mensagem').value);
            
        }, 2000);
    }

    // Navegação suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Ativar menu conforme scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.menu-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});