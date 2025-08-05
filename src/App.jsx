import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ShoppingCart, Menu, X, Instagram, Phone, Star, Truck, CreditCard, Shield, Percent } from 'lucide-react'
import fantigerLogo from './assets/fantiger-logo.png'
import nikeConjunto from './assets/nike-conjunto-verde.jpeg'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedSize, setSelectedSize] = useState('GG')
  const [quantity, setQuantity] = useState(1)

  const sizes = ['P', 'M', 'G', 'GG', 'XG']

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <img src={fantigerLogo} alt="Fantiger" className="h-12 w-12" />
              <span className="text-2xl font-bold text-orange-500">FANTIGER</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-orange-500 transition-colors">Início</a>
              <a href="#produtos" className="text-gray-700 hover:text-orange-500 transition-colors">Produtos</a>
              <a href="#contato" className="text-gray-700 hover:text-orange-500 transition-colors">Contato</a>
            </nav>

            {/* Cart and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="hidden md:flex items-center space-x-2">
                <ShoppingCart className="h-4 w-4" />
                <span>0</span>
              </Button>
              
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={toggleMenu}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-4">
                <a href="#inicio" className="text-gray-700 hover:text-orange-500 transition-colors">Início</a>
                <a href="#produtos" className="text-gray-700 hover:text-orange-500 transition-colors">Produtos</a>
                <a href="#contato" className="text-gray-700 hover:text-orange-500 transition-colors">Contato</a>
                <Button variant="outline" size="sm" className="flex items-center space-x-2 w-fit">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Carrinho (0)</span>
                </Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Bem-vindo à <span className="text-black">FANTIGER</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Sua loja de roupas esportivas de qualidade
          </p>
          <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-3 text-lg">
            Ver Produtos
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="font-semibold mb-2">Frete Grátis</h3>
              <p className="text-gray-600 text-sm">Para todo o Brasil</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="font-semibold mb-2">Parcele em 12x</h3>
              <p className="text-gray-600 text-sm">No cartão de crédito</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="font-semibold mb-2">Compra Segura</h3>
              <p className="text-gray-600 text-sm">Seus dados protegidos</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Percent className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="font-semibold mb-2">5% de Desconto</h3>
              <p className="text-gray-600 text-sm">No PIX ou Boleto</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="produtos" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Produto em Destaque</h2>
          
          <div className="max-w-6xl mx-auto">
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Product Image */}
                <div className="p-6">
                  <div className="relative">
                    <img 
                      src={nikeConjunto} 
                      alt="Conjunto Nike Dry Fit Verde" 
                      className="w-full h-96 object-cover rounded-lg"
                    />
                    <Badge className="absolute top-4 left-4 bg-green-500 hover:bg-green-600">
                      Novo
                    </Badge>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-6">
                  <CardHeader className="px-0 pt-0">
                    <div className="flex items-center space-x-2 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm text-gray-600">(4.9)</span>
                    </div>
                    <CardTitle className="text-2xl">Conjunto Nike Dry Fit</CardTitle>
                    <CardDescription className="text-lg">
                      Conjunto esportivo de alta qualidade, perfeito para treinos e atividades físicas.
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-0">
                    <div className="mb-6">
                      <div className="flex items-center space-x-4 mb-2">
                        <span className="text-3xl font-bold text-green-600">R$ 89,90</span>
                        <span className="text-lg text-gray-500 line-through">R$ 129,90</span>
                        <Badge variant="destructive">-31% OFF</Badge>
                      </div>
                      <p className="text-sm text-green-600 font-medium">R$ 85,41 com PIX (5% de desconto)</p>
                    </div>

                    {/* Size Selection */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Tamanho:</h4>
                      <div className="flex space-x-2">
                        {sizes.map((size) => (
                          <Button
                            key={size}
                            variant={selectedSize === size ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedSize(size)}
                            className={selectedSize === size ? "bg-orange-500 hover:bg-orange-600" : ""}
                          >
                            {size}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Quantidade:</h4>
                      <div className="flex items-center space-x-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                          -
                        </Button>
                        <span className="text-lg font-medium w-8 text-center">{quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Detalhes do Produto:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Material: Dry Fit de alta qualidade</li>
                        <li>• Cor: Verde</li>
                        <li>• Tamanho disponível: {selectedSize}</li>
                        <li>• Ideal para atividades esportivas</li>
                        <li>• Tecido respirável e confortável</li>
                      </ul>
                    </div>
                  </CardContent>

                  <CardFooter className="px-0 pb-0">
                    <div className="w-full space-y-3">
                      <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg">
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        Adicionar ao Carrinho
                      </Button>
                      <Button variant="outline" className="w-full py-3 text-lg">
                        Comprar Agora
                      </Button>
                    </div>
                  </CardFooter>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Entre em Contato</h2>
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-center justify-center space-x-3">
                <Instagram className="h-6 w-6 text-orange-500" />
                <div>
                  <p className="font-semibold">Instagram</p>
                  <p className="text-gray-600">@fantiger_014</p>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Phone className="h-6 w-6 text-orange-500" />
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-gray-600">(14) 99184-5417</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3">
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src={fantigerLogo} alt="Fantiger" className="h-10 w-10" />
                <span className="text-xl font-bold text-orange-500">FANTIGER</span>
              </div>
              <p className="text-gray-400">
                Sua loja de roupas esportivas de qualidade. Produtos selecionados para seu conforto e estilo.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Links Rápidos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#inicio" className="hover:text-orange-500 transition-colors">Início</a></li>
                <li><a href="#produtos" className="hover:text-orange-500 transition-colors">Produtos</a></li>
                <li><a href="#contato" className="hover:text-orange-500 transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contato</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Instagram: @fantiger_014</li>
                <li>WhatsApp: (14) 99184-5417</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Fantiger. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

