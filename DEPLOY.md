# Instruções de Deploy - Site Fantiger

## 🚀 Opções de Deploy

### 1. Vercel (Recomendado)

1. Acesse [vercel.com](https://vercel.com)
2. Conecte sua conta GitHub
3. Faça upload do projeto ou conecte o repositório
4. O deploy será automático

### 2. Netlify

1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta `dist/` para o deploy
3. Ou conecte com GitHub para deploy automático

### 3. GitHub Pages

1. Faça push do código para GitHub
2. Vá em Settings > Pages
3. Configure para usar GitHub Actions
4. Use o workflow do Vite para React

### 4. Deploy Manual

Se você quiser hospedar em seu próprio servidor:

1. Execute `pnpm run build`
2. Copie o conteúdo da pasta `dist/` para seu servidor web
3. Configure o servidor para servir arquivos estáticos

## 📁 Estrutura do Build

Após executar `pnpm run build`, você terá:

```
dist/
├── index.html              # Página principal
├── assets/
│   ├── index-[hash].css    # Estilos compilados
│   ├── index-[hash].js     # JavaScript compilado
│   ├── fantiger-logo-[hash].png
│   └── nike-conjunto-verde-[hash].jpeg
```

## 🔧 Configurações Importantes

### Variáveis de Ambiente

Se precisar de variáveis de ambiente, crie um arquivo `.env`:

```
VITE_API_URL=https://sua-api.com
VITE_WHATSAPP_NUMBER=5514991845417
```

### Configuração de Servidor

Para servidores que não suportam SPA (Single Page Application), adicione redirecionamento:

**Apache (.htaccess):**
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

**Nginx:**
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## 📱 Teste Antes do Deploy

Sempre teste localmente antes do deploy:

```bash
# Build de produção
pnpm run build

# Teste local da versão de produção
pnpm run preview
```

## 🌐 URLs de Exemplo

Após o deploy, seu site estará disponível em URLs como:

- **Vercel**: `https://fantiger-store.vercel.app`
- **Netlify**: `https://fantiger-store.netlify.app`
- **Domínio próprio**: `https://www.fantiger.com.br`

## 📊 Monitoramento

Considere adicionar:

- Google Analytics para acompanhar visitantes
- Google Search Console para SEO
- Hotjar ou similar para análise de comportamento

## 🔄 Atualizações Futuras

Para atualizar o site:

1. Faça as alterações no código
2. Execute `pnpm run build`
3. Faça novo deploy (automático se conectado ao Git)

## 📞 Suporte

Para dúvidas sobre o deploy ou funcionamento do site, consulte a documentação do React e Vite.

