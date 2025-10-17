# Jedizer Site - Landing Page Moderna

Uma landing page moderna criada com **Next.js 15** e **Tailwind CSS**, apresentando uma logo central da empresa e uma seção de parceria abaixo.

## 🎨 Características

- ✨ Design moderno e responsivo
- 🌓 Suporte a modo claro e escuro
- 📱 Totalmente mobile-friendly
- 🎯 Logo central com destaque
- 🤝 Seção dedicada à parceria
- ⚡ Otimizado com Next.js App Router
- 🎨 Estilizado com Tailwind CSS

## 🚀 Começando

### Instalação

As dependências já foram instaladas, mas se precisar reinstalar:

```bash
npm install
```

### Desenvolvimento

Para executar o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para visualizar o resultado.

## 📝 Personalizando a Landing Page

### Substituindo as Logos

Atualmente, a página usa placeholders para as logos. Para substituir:

1. **Logo Principal** - No arquivo `src/app/page.tsx`, substitua o elemento com classe `bg-gradient-to-br from-blue-500 to-purple-600` por uma tag `<Image>`:

```tsx
import Image from "next/image";

<Image
  src="/your-main-logo.png"
  alt="Company Logo"
  width={300}
  height={300}
  priority
/>
```

2. **Logo da Parceria** - Substitua de forma similar o elemento com classe `bg-gradient-to-br from-orange-400 to-red-500`.

### Personalizando Cores e Estilos

Todos os estilos são feitos com Tailwind CSS. Edite as classes no `src/app/page.tsx` para mudar cores, tamanhos e espaçamentos.

### Editando Textos

Personalize os seguintes textos em `src/app/page.tsx`:
- `"Your Company Name Here"` - Nome da sua empresa
- `"A Parceria"` - Título da seção de parceria
- `"a partner of"` - Texto antes do logo da parceria

## 📂 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx       # Layout global
│   ├── page.tsx         # Landing page principal
│   └── globals.css      # Estilos globais
└── ...
```

## 🛠️ Scripts Disponíveis

```bash
npm run dev     # Desenvolvimento
npm run build   # Build para produção
npm run start   # Executar build de produção
npm run lint    # Verificar linting
```

## 🚀 Deploy

Recomendamos usar [Vercel](https://vercel.com) para deploy, pois foi criado pelos mesmos desenvolvedores do Next.js.
