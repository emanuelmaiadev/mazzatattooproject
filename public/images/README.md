# Pasta de Imagens

Esta pasta contém todas as imagens do site.

## Estrutura

### `/logo/`
Coloque aqui:
- Logo principal (logo.svg, logo.png, etc.)
- Ícones da marca
- Favicon (se necessário)

**Formato recomendado:**
- SVG (preferencial para logo)
- PNG com fundo transparente
- Tamanho: 200x200px ou maior

### `/gallery/`
Coloque aqui:
- Imagens da galeria de tatuagens
- Fotos de trabalhos realizados

**Formato recomendado:**
- JPG ou PNG
- Tamanho: 800x800px ou maior
- Nomeie de forma descritiva (ex: `tattoo-realismo-01.jpg`)

### `/testimonials/`
Coloque aqui:
- Thumbnails dos vídeos de depoimentos
- Imagens relacionadas aos depoimentos

**Formato recomendado:**
- JPG ou PNG
- Tamanho: 800x450px (aspect ratio 16:9)

### `/hero/`
Coloque aqui:
- Imagem de fundo da seção hero (opcional)
- Imagens para efeitos visuais

**Formato recomendado:**
- JPG (para fotos)
- PNG com transparência (se necessário)
- Tamanho: 1920x1080px ou maior

### `/services/`
Coloque aqui:
- Imagens ilustrativas dos serviços
- Ícones customizados (se não usar lucide-react)

**Formato recomendado:**
- PNG ou SVG
- Tamanho: 400x400px ou maior

## Como usar as imagens no código

Para usar as imagens no Next.js, use o componente `Image` do Next.js:

```tsx
import Image from 'next/image'

<Image 
  src="/images/logo/logo.png" 
  alt="Mazza Tattoo Logo" 
  width={200} 
  height={200} 
/>
```

Ou para imagens de fundo:

```tsx
<div style={{ backgroundImage: 'url(/images/hero/background.jpg)' }}>
  {/* conteúdo */}
</div>
```

## Otimização

- Use formatos modernos (WebP) quando possível
- Comprima imagens antes de adicionar (use ferramentas como TinyPNG)
- Mantenha nomes de arquivos descritivos e em minúsculas
