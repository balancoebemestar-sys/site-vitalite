# Vitalite Terapias - Site Moderno

Bem-vindo ao novo site da Vitalite Terapias! Este é um site completo, responsivo e moderno, desenvolvido com HTML5, CSS3 e JavaScript puro.

## 📁 Estrutura de Arquivos

```
vitalite-site/
├── index.html           # Página principal do site
├── styles.css           # Estilos e design responsivo
├── script.js            # Funcionalidades JavaScript
├── videos.html          # Instruções para integrar vídeos
├── hero-image.jpg       # Imagem do hero section
├── servico-1.jpg        # Imagem do serviço 1 (Pés)
├── servico-2.jpg        # Imagem do serviço 2 (Spa)
├── servico-3.jpg        # Imagem do serviço 3 (Pedras)
└── README.md            # Este arquivo
```

## 🎨 Características

- ✅ **Design Moderno e Sofisticado** - Paleta de cores preto e dourado
- ✅ **Totalmente Responsivo** - Funciona perfeitamente em mobile, tablet e desktop
- ✅ **Animações Suaves** - Transições elegantes e efeitos de hover
- ✅ **Formulário de Agendamento** - Integrado com WhatsApp
- ✅ **Seção de Vídeos** - Espaço preparado para vídeos do YouTube
- ✅ **Menu Navegável** - Navegação fluida entre seções
- ✅ **Botão WhatsApp Flutuante** - Acesso rápido ao atendimento
- ✅ **SEO Otimizado** - Meta tags e estrutura semântica
- ✅ **Performance** - Código otimizado e carregamento rápido

## 🚀 Como Usar

### 1. Abrir o Site Localmente

Simplesmente abra o arquivo `index.html` em seu navegador:
- Clique duas vezes no arquivo `index.html`
- Ou arraste o arquivo para o navegador
- Ou use um servidor local (recomendado para melhor performance)

### 2. Usar um Servidor Local (Recomendado)

Se tiver Python instalado:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Depois acesse: `http://localhost:8000`

### 3. Integrar no Wix

Para colocar este site no Wix:

1. **Opção A - Incorporar como iFrame:**
   - Hospede os arquivos em um servidor (ex: GitHub Pages, Netlify, Vercel)
   - No Wix, vá para: Adicionar → Mais → iFrame
   - Cole a URL do seu site hospedado

2. **Opção B - Copiar o Código:**
   - Copie o conteúdo do `index.html`
   - No Wix, vá para: Adicionar → Mais → Código HTML
   - Cole o código
   - Copie o CSS do `styles.css` para a seção de estilos
   - Copie o JavaScript do `script.js` para a seção de scripts

## 📸 Substituir Imagens

As imagens foram geradas automaticamente. Para substituir por suas próprias:

1. **Imagem Hero (hero-image.jpg):**
   - Substitua o arquivo `hero-image.jpg` por sua imagem
   - Recomendado: 1920x1080px ou maior

2. **Imagens dos Serviços:**
   - `servico-1.jpg` - Massagem nos pés
   - `servico-2.jpg` - Spa/Banho
   - `servico-3.jpg` - Massagem com pedras
   - Recomendado: 1024x1024px (quadrado)

3. **Atualizar Referências no HTML:**
   - Se mudar os nomes dos arquivos, atualize também no `index.html`

## 🎬 Integrar Vídeos do YouTube

### Método 1: Editar o HTML

1. Abra o arquivo `index.html`
2. Procure por: `<!-- SEÇÃO DE VÍDEOS -->`
3. Substitua `VIDEO_ID` pelos IDs reais dos seus vídeos

### Método 2: Usar JavaScript

No console do navegador ou no `script.js`, use:

```javascript
integrarVideo('https://www.youtube.com/watch?v=VIDEO_ID', 'video-container-1');
```

### Como Obter o ID do Vídeo

- URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- ID: `dQw4w9WgXcQ`

## 📞 Personalizar Informações de Contato

Edite o arquivo `index.html` e procure por:

- **Telefone WhatsApp:** `https://wa.me/5521986164321`
- **Email:** `contato@vitaliteterapias.com`
- **Endereço:** `Rua Amaury Monteiro, 35 - Sala 210`
- **Horários:** Seção de horários no footer

Substitua pelos dados reais da Vitalite.

## 🎯 Funcionalidades JavaScript

### Formulário de Agendamento

O formulário envia os dados via WhatsApp automaticamente:

```javascript
// Preencha o formulário e clique em "Confirmar Agendamento"
// A mensagem será enviada para o WhatsApp
```

### Menu Mobile

O menu se adapta automaticamente para dispositivos móveis.

### Animações ao Scroll

Cards e elementos aparecem com animação ao entrar na tela.

### Contadores Animados

Os números na seção "Sobre" são animados quando a seção fica visível.

## 🔧 Personalizações Recomendadas

1. **Cores:**
   - Abra `styles.css`
   - Procure por `:root` no início do arquivo
   - Modifique as variáveis de cor

2. **Fontes:**
   - As fontes usam Google Fonts (Segoe UI)
   - Para mudar, edite a propriedade `font-family` em `body`

3. **Conteúdo:**
   - Edite os textos diretamente no `index.html`
   - Atualize descrições, depoimentos, etc.

## 📱 Responsividade

O site foi testado em:
- ✅ Desktop (1920px, 1366px, 1024px)
- ✅ Tablet (768px, 834px)
- ✅ Mobile (480px, 375px, 320px)

## 🌐 Hospedagem Recomendada

Para hospedar este site gratuitamente:

1. **GitHub Pages** - Grátis, fácil de usar
2. **Netlify** - Grátis com deploy automático
3. **Vercel** - Grátis com excelente performance
4. **Cloudflare Pages** - Grátis e rápido

## 🔐 Segurança

- Nenhum dado sensível é armazenado localmente
- Formulários enviam via WhatsApp (seguro)
- Sem dependências externas perigosas

## 📊 SEO

O site inclui:
- Meta tags otimizadas
- Estrutura semântica HTML5
- URLs amigáveis
- Imagens com alt text

## 🐛 Solução de Problemas

### Imagens não aparecem
- Verifique se os arquivos `.jpg` estão na mesma pasta que o `index.html`
- Verifique os nomes dos arquivos (case-sensitive)

### Vídeos não aparecem
- Verifique se o ID do vídeo está correto
- O vídeo deve estar público no YouTube

### Formulário não funciona
- Verifique se o número do WhatsApp está correto
- Certifique-se de incluir o código do país (+55 para Brasil)

### Menu não funciona em mobile
- Limpe o cache do navegador
- Tente em outro navegador

## 📝 Licença

Este site foi desenvolvido especificamente para a Vitalite Terapias.

## 💬 Suporte

Para dúvidas ou alterações, entre em contato com o desenvolvedor.

---

**Desenvolvido com ❤️ para Vitalite Terapias**

Versão: 1.0  
Última atualização: 30 de março de 2026
