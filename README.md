# Sarax Construtora & Incorporadora

Projeto Next.js (App Router) + TypeScript + Tailwind CSS com:
- **Three.js** (Shader GLSL mineral verde-oliva `#555F54` no Hero)
- **Lenis** (Scroll suave com inércia)
- **Framer Motion** (Depth-of-Field com blur no scroll, Progressive Blur entre seções, galeria horizontal da Elevatta com skew por velocidade, cursor magnético e gaveta de viabilidade)
- **Recharts** (Gráfico financeiro de desembolso vs. mercado em 18 meses)

## Como rodar localmente

```bash
cd sarax-construtora
npm install
npm run dev
```

Depois abra `http://localhost:3000` no navegador.

## Próximos passos recomendados
1. Substitua as imagens da Unsplash em `src/components/SaraxSite.tsx` pelas fotos reais das obras da Sarax e da fábrica Elevatta (colocando-as em `public/images/`).
2. Conecte o formulário de **Estudo de Viabilidade** diretamente à URL oficial do WhatsApp (`https://wa.me/55...`) ou a uma API route em `src/app/api/`.
