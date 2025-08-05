# Fantiger - Loja de Roupas Esportivas

Site profissional para a loja Fantiger, desenvolvido com React, Tailwind CSS e componentes shadcn/ui.

## 🚀 Características

- Design responsivo para desktop e mobile
- Interface moderna com cores da marca (laranja/preto)
- Produto em destaque com seleção de tamanhos
- Seção de contato com WhatsApp e Instagram
- Funcionalidades de carrinho de compras
- Otimizado para SEO

## 🛠️ Tecnologias Utilizadas

- React 18
- Vite
- Tailwind CSS
- shadcn/ui Components
- Lucide Icons
- Framer Motion

## 📦 Instalação e Execução

```bash
# Instalar dependências
pnpm install

# Executar em modo desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview
```

## 📝 Como Adicionar Mais Produtos

Para adicionar novos produtos ao site, siga estes passos:

### 1. Adicionar Imagens dos Produtos

1. Coloque as imagens dos produtos na pasta `src/assets/`
2. Use nomes descritivos como `produto-nome-cor.jpg`

### 2. Criar Array de Produtos

No arquivo `src/App.jsx`, adicione um array de produtos no início do componente:

```javascript
const produtos = [
  {
    id: 1,
    nome: "Conjunto Nike Dry Fit",
    descricao: "Conjunto esportivo de alta qualidade, perfeito para treinos e atividades físicas.",
    preco: 89.90,
    precoOriginal: 129.90,
    desconto: 31,
    imagem: nikeConjunto,
    tamanhos: ['P', 'M', 'G', 'GG', 'XG'],
    cor: "Verde",
    material: "Dry Fit de alta qualidade",
    categoria: "Conjuntos"
  },
  {
    id: 2,
    nome: "Novo Produto",
    descricao: "Descrição do novo produto...",
    preco: 99.90,
    precoOriginal: 149.90,
    desconto: 33,
    imagem: novoProdutoImagem,
    tamanhos: ['P', 'M', 'G', 'GG'],
    cor: "Azul",
    material: "Material do produto",
    categoria: "Categoria"
  }
  // Adicione mais produtos aqui...
];
```

### 3. Modificar a Seção de Produtos

Substitua a seção "Produto em Destaque" por uma grade de produtos:

```javascript
{/* Products Grid */}
<section id="produtos" className="py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12">Nossos Produtos</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {produtos.map((produto) => (
        <Card key={produto.id} className="overflow-hidden">
          <div className="relative">
            <img 
              src={produto.imagem} 
              alt={produto.nome}
              className="w-full h-64 object-cover"
            />
            <Badge className="absolute top-4 left-4 bg-green-500">
              -{produto.desconto}% OFF
            </Badge>
          </div>
          
          <CardHeader>
            <CardTitle className="text-lg">{produto.nome}</CardTitle>
            <CardDescription>{produto.descricao}</CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold text-green-600">
                R$ {produto.preco.toFixed(2)}
              </span>
              <span className="text-lg text-gray-500 line-through">
                R$ {produto.precoOriginal.toFixed(2)}
              </span>
            </div>
            
            <div className="flex space-x-2 mb-4">
              {produto.tamanhos.map((tamanho) => (
                <Button key={tamanho} variant="outline" size="sm">
                  {tamanho}
                </Button>
              ))}
            </div>
          </CardContent>
          
          <CardFooter>
            <Button className="w-full bg-orange-500 hover:bg-orange-600">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Adicionar ao Carrinho
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  </div>
</section>
```

### 4. Adicionar Funcionalidades Avançadas

Para funcionalidades mais avançadas, considere:

- **Carrinho de Compras**: Implementar estado global com Context API ou Redux
- **Página de Produto Individual**: Criar rotas com React Router
- **Filtros e Busca**: Adicionar componentes de filtro por categoria, preço, etc.
- **Checkout**: Integrar com APIs de pagamento
- **Admin Panel**: Criar interface para gerenciar produtos

## 🎨 Personalização de Cores

As cores da marca estão definidas no arquivo `src/App.css`. Para alterar:

```css
:root {
  --primary-orange: #f97316; /* Laranja principal */
  --primary-black: #000000;  /* Preto principal */
  --accent-green: #22c55e;   /* Verde para preços */
}
```

## 📱 Contato da Loja

- **Instagram**: @fantiger_014
- **WhatsApp**: (14) 99184-5417
- **Nome da Loja**: Fantiger

## 🚀 Deploy

O site está pronto para deploy em plataformas como:
- Vercel
- Netlify
- GitHub Pages

Execute `pnpm run build` para gerar os arquivos de produção na pasta `dist/`.

## 📄 Licença

Este projeto foi desenvolvido para a loja Fantiger. Todos os direitos reservados.

