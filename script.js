// ============================================
// VITALITE TERAPIAS - JAVASCRIPT
// ============================================

// Menu Mobile Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Scroll suave para agendamento
function scrollToAgendamento() {
    const agendamentoSection = document.getElementById('agendamento');
    if (agendamentoSection) {
        agendamentoSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Formulário de Agendamento
const formAgendamento = document.getElementById('formAgendamento');

if (formAgendamento) {
    formAgendamento.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Coletar dados do formulário
        const nome = document.getElementById('nome').value;
        const telefone = document.getElementById('telefone').value;
        const email = document.getElementById('email').value;
        const servico = document.getElementById('servico').value;
        const data = document.getElementById('data').value;
        const horario = document.getElementById('horario').value;
        const mensagem = document.getElementById('mensagem').value;

        // Validar campos
        if (!nome || !telefone || !email || !servico || !data || !horario) {
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }

        // Criar mensagem para WhatsApp
        const textoWhatsApp = `
Olá! Gostaria de agendar uma sessão na Vitalite Terapias.

*Dados do Agendamento:*
Nome: ${nome}
Telefone: ${telefone}
Email: ${email}
Serviço: ${servico}
Data: ${formatarData(data)}
Horário: ${horario}
${mensagem ? `Mensagem: ${mensagem}` : ''}

Obrigado!
        `.trim();

        // Codificar mensagem para URL
        const mensagemCodificada = encodeURIComponent(textoWhatsApp);

        // Redirecionar para WhatsApp
        window.open(`https://wa.me/5521986164321?text=${mensagemCodificada}`, '_blank');

        // Limpar formulário
        formAgendamento.reset();
        
        alert('Redirecionando para WhatsApp... Sua mensagem será enviada!');
    });
}

// Função para formatar data
function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
}

// Adicionar animação ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar cards para animação
document.querySelectorAll('.diferencial-card, .servico-card, .depoimento-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Validação de email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Formatar telefone
function formatarTelefone(telefone) {
    return telefone.replace(/\D/g, '').slice(0, 11);
}

// Adicionar máscara de telefone
const inputTelefone = document.getElementById('telefone');
if (inputTelefone) {
    inputTelefone.addEventListener('input', function() {
        this.value = formatarTelefone(this.value);
    });
}

// Definir data mínima no input de data (hoje)
const inputData = document.getElementById('data');
if (inputData) {
    const hoje = new Date().toISOString().split('T')[0];
    inputData.min = hoje;
}

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Adicionar classe ativa ao menu durante scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Função para adicionar vídeos do YouTube
function adicionarVideoYouTube(containerId, videoId) {
    const container = document.getElementById(containerId);
    if (container) {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}`;
        iframe.width = '100%';
        iframe.height = '400';
        iframe.frameborder = '0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        container.appendChild(iframe);
    }
}

// Exemplo de uso (descomente e ajuste com IDs reais):
// adicionarVideoYouTube('video-container-1', 'VIDEO_ID_AQUI');

// Contador de números (para seção sobre)
function animarContadores() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        const isPercentage = stat.textContent.includes('%');
        const finalValue = isPercentage ? parseInt(stat.textContent) : target;
        
        let current = 0;
        const increment = finalValue / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= finalValue) {
                stat.textContent = isPercentage ? finalValue + '%' : finalValue + '+';
                clearInterval(timer);
            } else {
                stat.textContent = isPercentage ? Math.floor(current) + '%' : Math.floor(current) + '+';
            }
        }, 30);
    });
}

// Chamar animação quando seção sobre entra em view
const sobreSection = document.querySelector('.sobre');
if (sobreSection) {
    const observerSobre = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarContadores();
                observerSobre.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observerSobre.observe(sobreSection);
}

// Função para adicionar classe active ao nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
`;
document.head.appendChild(style);

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('Vitalite Terapias - Site carregado com sucesso!');
    
    // Adicionar efeito de scroll ao header
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
});

// Função para integrar vídeos do YouTube facilmente
// Use assim: integrarVideo('https://www.youtube.com/watch?v=VIDEO_ID')
function integrarVideo(urlYoutube, containerId) {
    const videoId = extrairVideoId(urlYoutube);
    if (videoId && containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `
                <div class="video-container">
                    <iframe 
                        src="https://www.youtube.com/embed/${videoId}" 
                        allowfullscreen 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
                    </iframe>
                </div>
            `;
        }
    }
}

function extrairVideoId(url) {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
}

// Exportar funções globais
window.scrollToAgendamento = scrollToAgendamento;
window.integrarVideo = integrarVideo;
window.adicionarVideoYouTube = adicionarVideoYouTube;
