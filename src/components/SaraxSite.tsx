"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import * as THREE from "three";
import Lenis from "lenis";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useMotionValue,
  useMotionTemplate,
  animate,
} from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ArrowUpRight, X, Menu, ArrowRight } from "lucide-react";

/* ============================================================================
   1. TYPES & DATA STRUCTURES
   ============================================================================ */

interface Discipline {
  id: string;
  name: string;
  scope: string;
  summary: string;
  image: string;
}

interface ElevattaItem {
  code: string;
  name: string;
  spec: string;
  detail: string;
  image: string;
}

interface ErrorItem {
  num: string;
  impact: string;
  title: string;
  truth: string;
}

type StandardKey = "alto" | "investimento" | "galpao";

const DISCIPLINES: Discipline[] = [
  {
    id: "planejamento",
    name: "Planejamento",
    scope: "Viabilidade & Orçamento Fechado",
    summary:
      "Antes de cavar a primeira estaca, fechamos cronograma físico-financeiro, curva de desembolso e previsão real de margem do imóvel.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "arquitetura",
    name: "Arquitetura",
    scope: "Plantas Inteligentes & Fachadas",
    summary:
      "Projetos compatibilizados que eliminam áreas perdidas, aproveitam ventilação natural e destacam o imóvel no mercado de alto padrão.",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "engenharia",
    name: "Engenharia",
    scope: "Rigor Técnico & Canteiro Limpo",
    summary:
      "Execução acompanhada diariamente em campo: fundação, aço, instalações e normas técnicas que evitam retrabalho e patologias.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "incorporacao",
    name: "Incorporação",
    scope: "Imóveis que Geram Lucro",
    summary:
      "Estruturamos operações residenciais e comerciais da escolha do lote ao registro, transformando capital imobilizado em patrimônio valorizado.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "vendas",
    name: "Vendas & Liquidez",
    scope: "Posicionamento & Revenda",
    summary:
      "Construímos pensando em quem vai comprar depois: padrão de acabamento e documentação regularizada para acelerar a liquidez.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "reforma",
    name: "Reforma Estratégica",
    scope: "Valorização de Ativos Existentes",
    summary:
      "Intervenções cirúrgicas em imóveis prontos e pontos comerciais para elevar avaliação bancária, aluguel ou preço final de venda.",
    image:
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=900&q=80",
  },
];

const ELEVATTA_CATALOG: ElevattaItem[] = [
  {
    code: "ELV-01",
    name: "Cobogó Triangular",
    spec: "Concreto Arquitetônico · Ventilação & Sombra",
    detail:
      "Elemento vazado com geometria limpa para fachadas, muros e divisórias. Filtra a incidência solar direta mantendo privacidade e identidade visual.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    code: "ELV-02",
    name: "Blocos Estruturais",
    spec: "Alta Resistência · Precisão Dimensional",
    detail:
      "Produção própria em escala controlada, reduzindo desperdício de argamassa, acelerando o levante de alvenaria e garantindo prumo impecável.",
    image:
      "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1000&q=80",
  },
  {
    code: "ELV-03",
    name: "Pavers Intertravados",
    spec: "Drenagem & Tráfego Pesado",
    detail:
      "Pisos de concreto de alta durabilidade para acessos residenciais, calçadas e pátios industriais, com assentamento rápido e manutenção simples.",
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    code: "ELV-04",
    name: "Estruturas Pré-Moldadas",
    spec: "Galpões & Obras Comerciais · Frota Munck",
    detail:
      "Pilares, vigas e fechamentos fabricados fora do canteiro e içados no prazo, cortando meses do cronograma de galpões e empreendimentos comerciais.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
  },
];

const FIVE_ERRORS: ErrorItem[] = [
  {
    num: "01",
    impact: "Estouro de 18% a 30% no custo final",
    title: "Começar a obra sem projetos compatibilizados.",
    truth:
      "Quando arquitetônico, estrutural, elétrico e hidráulico não conversam antes da fundação, a equipe quebra parede pronta e refaz serviço pago duas vezes. Na Sarax, o canteiro só abre com compatibilização fechada.",
  },
  {
    num: "02",
    impact: "Falta de caixa na metade do cronograma",
    title: "Orçar a construção pelo chute do valor por m².",
    truth:
      "Tabela genérica ignora topografia do terreno, tipo de fundação, esquadrias e padrão real de acabamento. Trabalhamos com quantitativo detalhado por etapa para o investidor saber exatamente quanto desembolsa a cada mês.",
  },
  {
    num: "03",
    impact: "Desperdício invisível de até 12% em insumos",
    title: "Canteiro bagunçado e compras de última hora.",
    truth:
      "Obra desorganizada perde material, trava a produtividade da equipe e obriga a comprar no varejo pagando frete emergencial. Nosso canteiro segue rotina limpa e abastecimento direto, integrado à Elevatta.",
  },
  {
    num: "04",
    impact: "Desvalorização e manutenção precoce",
    title: "Economizar no que fica escondido sob o revestimento.",
    truth:
      "Cortar custo em impermeabilização de baldrame, drenagem ou bitola de aço não aparece na foto da entrega, mas vira infiltração e trinca em dois anos. A qualidade da Sarax começa exatamente no que ninguém vê.",
  },
  {
    num: "05",
    impact: "Imóvel parado meses sem proposta",
    title: "Construir sem pensar no comprador ou na avaliação.",
    truth:
      "Escolhas pessoais demais travam a revenda. Projetamos layout, fachada e documentação com foco em liquidez — porque não construímos apenas imóveis, construímos oportunidades reais de lucro.",
  },
];

/* ============================================================================
   2. OFFICIAL SARAX WORDMARK SVG
   ============================================================================ */

function SaraxWordmark({
  className = "h-7 w-auto",
  color = "#EFECE6",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Sarax Construtora & Incorporadora"
    >
      <path
        d="M44.5 19.5C42.8 11.2 35.2 6 24.8 6C13.2 6 5.5 12.6 5.5 21.8C5.5 23.2 5.7 24.5 6.1 25.8H17.2C16.8 24.7 16.6 23.6 16.6 22.3C16.6 17.8 19.8 15.2 24.8 15.2C29.6 15.2 32.8 17.5 33.8 21.5H44.5V19.5Z"
        fill={color}
      />
      <path
        d="M7.2 31.2C11.4 35.4 18.4 37.8 26.2 40.4C31.8 42.3 34.8 44.5 34.8 48.6C34.8 53.4 30.8 56.4 24.8 56.4C22.4 56.4 20.2 55.9 18.4 55.1L16.2 63.4C19.1 64.5 22.4 65 25.8 65C38.4 65 46.2 58.2 46.2 47.8C46.2 38.6 40.2 33.6 28.6 29.8C22.2 27.7 17.8 26.2 14.5 24.2L7.2 31.2Z"
        fill={color}
      />
      <path
        d="M79.5 6.5H68.8L54.2 43.2H65.5L74.1 20.1L81.4 39.2H92.8L79.5 6.5Z"
        fill={color}
      />
      <path
        d="M48.5 64.2H60.2C66.8 51.8 77.6 44.5 91.5 44.5C105.4 44.5 116.2 51.8 122.8 64.2H134.8C126.4 46.2 111.2 34.5 91.5 34.5C71.8 34.5 56.6 46.2 48.5 64.2Z"
        fill={color}
      />
      <path
        d="M84.2 50.5L88.8 64.2H99.8L93.4 48.2C90.2 48.2 87.1 49.1 84.2 50.5Z"
        fill={color}
      />
      <path
        d="M105.5 6.5H129.2C142.8 6.5 151.8 13.8 151.8 25.4C151.8 35.8 144.2 43.2 132.4 44.5L128.6 35.2C136.4 34.6 140.8 30.8 140.8 25.4C140.8 19.6 136.2 16 128.4 16H116.2L105.5 6.5Z"
        fill={color}
      />
      <path
        d="M192.2 6.5H181.2L162.8 53.5H174.2L186.7 20.5L199.2 53.5H210.6L192.2 6.5Z"
        fill={color}
      />
      <path
        d="M153.5 64.2H165.4C170.5 53.8 178.1 48.5 186.7 48.5C195.3 48.5 202.9 53.8 208 64.2H219.9C212.8 47.4 201.4 38.5 186.7 38.5C172 38.5 160.6 47.4 153.5 64.2Z"
        fill={color}
      />
      <path
        d="M232.5 6.5H245.8L261.2 28.4L276.6 6.5H289.9L267.8 36.2H254.6L232.5 6.5Z"
        fill={color}
      />
      <path
        d="M254.6 42.2H267.8L289.9 64.2H276.2L261.2 48.6L246.2 64.2H232.5L254.6 42.2Z"
        fill={color}
      />
      <path d="M298.5 55.8H309.5V61.2L304.2 64.2H298.5V55.8Z" fill={color} />
    </svg>
  );
}

/* ============================================================================
   3. THREE.JS GLSL MINERAL CONCRETE BACKDROP
   ============================================================================ */

function HeroWebGLBackdrop() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | undefined;
    let geometry: THREE.PlaneGeometry | undefined;
    let material: THREE.ShaderMaterial | undefined;
    let frameId = 0;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      });
      // Cap at 1.0 DPR for soft procedural concrete — cuts fragment shader pixels by >2x
      renderer.setPixelRatio(1);
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      const uniforms = {
        uTime: { value: 0 },
        uResolution: {
          value: new THREE.Vector2(
            container.clientWidth,
            container.clientHeight
          ),
        },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      };

      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        precision mediump float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 3; i++) {
            v += a * noise(p);
            p *= 2.02;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = vUv;
          vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);

          vec3 oliveBase = vec3(0.333, 0.373, 0.329);
          vec3 oliveDeep = vec3(0.220, 0.250, 0.218);
          vec3 warmLight = vec3(0.465, 0.490, 0.440);

          float n1 = fbm(uv * 2.8 + vec2(uTime * 0.035, -uTime * 0.02));
          float n2 = fbm(uv * 5.2 - vec2(uTime * 0.02, uTime * 0.03) + n1 * 0.65);

          float distToMouse = distance(uv * aspect, uMouse * aspect);
          float softLight = exp(-distToMouse * 2.15) * 0.34;

          vec3 col = mix(oliveDeep, oliveBase, smoothstep(0.15, 0.85, n1));
          col = mix(col, warmLight, smoothstep(0.45, 0.92, n2) * 0.35 + softLight);

          float grain = (hash(gl_FragCoord.xy + fract(uTime) * 10.0) - 0.5) * 0.032;
          col += grain;

          float vig = smoothstep(1.2, 0.15, length((uv - 0.5) * vec2(1.1, 0.9)));
          col *= mix(0.82, 1.04, vig);

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      geometry = new THREE.PlaneGeometry(2, 2);
      material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h);
        uniforms.uResolution.value.set(w, h);
      };

      const handlePointerMove = (e: MouseEvent) => {
        pointer.tx = e.clientX / Math.max(window.innerWidth, 1);
        pointer.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      };

      window.addEventListener("resize", handleResize);
      window.addEventListener("mousemove", handlePointerMove, {
        passive: true,
      });

      const clock = new THREE.Clock();
      let isVisible = true;
      let isPageVisible = !document.hidden;

      const renderLoop = () => {
        if (!isVisible || !isPageVisible) {
          frameId = 0;
          return;
        }
        uniforms.uTime.value = clock.getElapsedTime();
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        uniforms.uMouse.value.set(pointer.x, pointer.y);
        renderer?.render(scene, camera);
        frameId = requestAnimationFrame(renderLoop);
      };

      const startLoop = () => {
        if (!frameId && isVisible && isPageVisible) {
          frameId = requestAnimationFrame(renderLoop);
        }
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) startLoop();
        },
        { threshold: 0 }
      );
      observer.observe(container);

      const handleVisibilityChange = () => {
        isPageVisible = !document.hidden;
        if (isPageVisible) startLoop();
      };
      document.addEventListener("visibilitychange", handleVisibilityChange);

      startLoop();

      return () => {
        cancelAnimationFrame(frameId);
        observer.disconnect();
        document.removeEventListener(
          "visibilitychange",
          handleVisibilityChange
        );
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("mousemove", handlePointerMove);
        geometry?.dispose();
        material?.dispose();
        if (renderer) {
          renderer.dispose();
          if (
            renderer.domElement &&
            renderer.domElement.parentNode === container
          ) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 opacity-95"
    />
  );
}

/* ============================================================================
   4. PROGRESSIVE BLUR SECTION DIVIDER
   ============================================================================ */

function ProgressiveBlurDivider({
  fromColor,
  toColor,
}: {
  fromColor: string;
  toColor: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 -my-12 h-24 w-full pointer-events-none"
      style={{
        background: `linear-gradient(to bottom, ${fromColor} 0%, ${fromColor}E6 22%, ${toColor}E6 78%, ${toColor} 100%)`,
      }}
    />
  );
}

/* ============================================================================
   5. MOTION & SCROLL PHYSICS HELPERS
   ============================================================================ */

function AnimatedBRL({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef<number>(value);

  useEffect(() => {
    const controls = animate(prevRef.current, value, {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    prevRef.current = value;
    return () => controls.stop();
  }, [value]);

  const formatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(display);

  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
}

function MaskReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "108%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

function DepthOfFieldSection({
  id,
  className = "",
  children,
  onMouseMove,
  headerTheme,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  onMouseMove?: (e: React.MouseEvent<HTMLElement>) => void;
  headerTheme?: "olive" | "light" | "dark";
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["end end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });

  const scale = useTransform(smoothProgress, [0.15, 0.95], [1, 0.96]);
  const opacity = useTransform(smoothProgress, [0.15, 0.95], [1, 0.55]);

  return (
    <section
      id={id}
      ref={sectionRef}
      data-header-theme={headerTheme}
      onMouseMove={onMouseMove}
      className={`relative ${className}`}
    >
      <motion.div
        style={{ scale, opacity, transformOrigin: "center bottom" }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}

function HeroPhotoMask() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 92%", "start 22%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
  });

  const insetY = useTransform(smoothProgress, [0, 1], [7, 0]);
  const insetX = useTransform(smoothProgress, [0, 1], [5, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}%)`;

  return (
    <div ref={containerRef} className="relative mt-14 sm:mt-20">
      <motion.div
        style={{ clipPath }}
        className="relative w-full aspect-[16/9] overflow-hidden bg-[#2A3029]"
      >
        <img
          src="/images/sarax-tapume.jpg"
          alt="Tapume de obra Sarax Construtora & Incorporadora — Solidez, inovação e compromisso"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101210]/20 via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </div>
  );
}

function FocusRevealFrame({
  dragContainerRef,
  onStartDrag,
  children,
}: {
  dragContainerRef: React.MutableRefObject<HTMLDivElement | null>;
  onStartDrag: (clientX: number) => void;
  children: React.ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 92%", "start 42%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
  });

  const opacity = useTransform(smoothProgress, [0, 1], [0.65, 1]);
  const scale = useTransform(smoothProgress, [0, 1], [0.97, 1]);

  return (
    <div ref={wrapperRef} className="relative">
      <motion.div
        ref={dragContainerRef}
        style={{ opacity, scale }}
        onMouseDown={(e) => onStartDrag(e.clientX)}
        onTouchStart={(e) => onStartDrag(e.touches[0].clientX)}
        className="relative w-full aspect-[4/3] sm:aspect-[16/9] overflow-hidden select-none cursor-ew-resize bg-[#1A1D1A] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

function ElevattaHorizontalShowcase() {
  const outerRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [maxTranslate, setMaxTranslate] = useState(900);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const updateLayout = () => {
      const desktop = mq.matches;
      setIsDesktop(desktop);
      if (desktop && trackRef.current) {
        const overflow = trackRef.current.scrollWidth - window.innerWidth + 96;
        setMaxTranslate(Math.max(overflow, 0));
      }
    };

    updateLayout();
    mq.addEventListener("change", updateLayout);
    window.addEventListener("resize", updateLayout);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && trackRef.current) {
      observer = new ResizeObserver(updateLayout);
      observer.observe(trackRef.current);
    }

    return () => {
      mq.removeEventListener("change", updateLayout);
      window.removeEventListener("resize", updateLayout);
      observer?.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smoothXProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const x = useTransform(smoothXProgress, [0, 1], [0, -maxTranslate]);
  const scrollVelocity = useVelocity(scrollYProgress);
  const rawSkew = useTransform(scrollVelocity, [-1.5, 1.5], [4.5, -4.5]);
  const skewX = useSpring(rawSkew, { stiffness: 180, damping: 28 });

  return (
    <section
      id="elevatta"
      ref={outerRef}
      data-header-theme="dark"
      className="relative bg-[#101210] text-[#EFECE6] border-t border-[#EFECE6]/10"
      style={
        isDesktop
          ? { height: `${Math.max(maxTranslate + 900, 1800)}px` }
          : undefined
      }
    >
      <div
        className={
          isDesktop
            ? "sticky top-0 h-screen flex flex-col justify-center overflow-hidden"
            : "py-24 flex flex-col justify-center overflow-hidden"
        }
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 w-full mb-10 lg:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#B67E4A] mb-3">
                Divisão Industrial Própria
              </div>
              <h2 className="text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-monumental">
                Elevatta Pré-Moldados.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#EFECE6]/65 max-w-md leading-relaxed">
              Fabricamos nossos próprios blocos, pavers, cobogós e estruturas
              pré-moldadas com logística em caminhão Munck — menos atraso, mais
              margem na obra.
            </p>
          </div>
        </div>

        <motion.div
          ref={trackRef}
          style={isDesktop ? { x } : undefined}
          className="flex flex-col lg:flex-row gap-8 lg:gap-10 px-6 sm:px-10 lg:w-max will-change-transform"
        >
          {ELEVATTA_CATALOG.map((item) => (
            <motion.article
              key={item.code}
              style={isDesktop ? { skewX } : undefined}
              className="w-full lg:w-[440px] xl:w-[480px] shrink-0 space-y-5 will-change-transform"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1D1A]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 text-xs font-medium text-[#EFECE6] bg-[#101210]/75 px-2.5 py-1 tabular-nums">
                  {item.code}
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-medium tracking-monumental">
                  {item.name}
                </h3>
                <div className="text-xs uppercase tracking-[0.1em] text-[#B67E4A]">
                  {item.spec}
                </div>
                <p className="text-sm text-[#EFECE6]/70 leading-relaxed pt-1">
                  {item.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ErrorDepthCard({
  err,
  idx,
  isLast,
}: {
  err: ErrorItem;
  idx: number;
  isLast: boolean;
}) {
  const cardSlotRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardSlotRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.94]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [1, isLast ? 1 : 0.55]
  );

  return (
    <div ref={cardSlotRef} className="relative pb-8">
      <motion.div
        style={{
          top: `${96 + idx * 20}px`,
          scale,
          opacity,
        }}
        className="sticky bg-[#1A1D1A] text-[#EFECE6] p-8 sm:p-12 shadow-2xl border border-[#EFECE6]/10 will-change-transform"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-6 border-b border-[#EFECE6]/12">
          <span className="text-sm text-[#EFECE6]/45 tabular-nums">
            Erro {err.num} / 05
          </span>
          <span className="text-sm font-medium text-[#B67E4A]">
            {err.impact}
          </span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-medium tracking-monumental mb-5 leading-tight">
          {err.title}
        </h3>
        <p className="text-base sm:text-lg text-[#EFECE6]/75 leading-relaxed max-w-2xl">
          {err.truth}
        </p>
      </motion.div>
    </div>
  );
}

/* ============================================================================
   5.5. ARCHITECTURAL SITE INTRO (ON LOAD / RELOAD)
   ============================================================================ */

function SaraxIntro({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const controls = animate(0, 100, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setProgress(Math.round(latest)),
    });

    const timer = window.setTimeout(() => {
      onCompleteRef.current();
    }, 1580);

    return () => {
      controls.stop();
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <motion.div
      initial={{ y: "0%" }}
      exit={{
        y: "-100%",
        transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-[100] bg-[#101210] text-[#EFECE6] flex flex-col justify-between p-6 sm:p-10 select-none will-change-transform"
    >
      {/* Top architectural bar */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#EFECE6]/55">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Sarax · Brasília — DF
        </motion.span>
        <span className="tabular-nums font-medium text-[#EFECE6]/80">
          {String(progress).padStart(2, "0")}%
        </span>
      </div>

      {/* Center brand reveal */}
      <div className="flex flex-col items-center justify-center gap-6 px-4">
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <SaraxWordmark
              className="h-10 sm:h-14 md:h-16 w-auto"
              color="#EFECE6"
            />
          </motion.div>
        </div>

        {/* Hairline progress bar */}
        <div className="w-56 sm:w-72 h-[1px] bg-[#EFECE6]/15 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
            className="h-full w-full bg-[#B67E4A]"
          />
        </div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "120%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#EFECE6]/60 text-center"
          >
            Construindo sonhos · Entregando valor
          </motion.p>
        </div>
      </div>

      {/* Bottom architectural metadata & skip */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#EFECE6]/45">
        <span className="uppercase tracking-[0.16em]">
          Construtora &amp; Incorporadora
        </span>
        <button
          type="button"
          onClick={onComplete}
          className="uppercase tracking-[0.18em] hover:text-[#EFECE6] transition-colors cursor-pointer"
        >
          Pular
        </button>
      </div>
    </motion.div>
  );
}

/* ============================================================================
   6. MAIN SARAX SITE COMPONENT (WITH LENIS SMOOTH SCROLL)
   ============================================================================ */

export default function SaraxSite() {
  const dragContainerRef = useRef<HTMLDivElement | null>(null);

  // Smooth inertial scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Magnetic Cursor Motion Values
  const rawCursorX = useMotionValue(-400);
  const rawCursorY = useMotionValue(-400);
  const smoothCursorX = useSpring(rawCursorX, {
    stiffness: 220,
    damping: 28,
    mass: 0.4,
  });
  const smoothCursorY = useSpring(rawCursorY, {
    stiffness: 220,
    damping: 28,
    mass: 0.4,
  });

  const [showIntro, setShowIntro] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [hoveredDiscipline, setHoveredDiscipline] =
    useState<Discipline | null>(null);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [headerTheme, setHeaderTheme] = useState<"olive" | "light" | "dark">(
    "olive"
  );

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-header-theme]")
    );
    let rafId = 0;

    const updateHeader = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const scrolled = scrollTop > 24;
      setHeaderScrolled((prev) => (prev === scrolled ? prev : scrolled));

      const probeY = 36;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const next = sec.dataset.headerTheme as
            | "olive"
            | "light"
            | "dark"
            | undefined;
          if (next) {
            setHeaderTheme((prev) => (prev === next ? prev : next));
          }
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateHeader);
      }
    };

    updateHeader();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const [splitPct, setSplitPct] = useState(50);
  const isDraggingRef = useRef(false);

  const [selectedArea, setSelectedArea] = useState<number>(220);
  const [selectedStandard, setSelectedStandard] = useState<StandardKey>("alto");

  const [formData, setFormData] = useState({
    objetivo: "Construir para Investir",
    area: "220 m²",
    terreno: "Já possuo terreno",
    nome: "",
    whatsapp: "",
    observacoes: "",
  });

  const handleIndexMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    rawCursorX.set(e.clientX + 28);
    rawCursorY.set(e.clientY - 120);
  };

  const updateSplitFromClientX = (clientX: number) => {
    if (!dragContainerRef.current) return;
    const rect = dragContainerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(6, Math.min(94, pct)));
  };

  const handleStartDrag = (clientX: number) => {
    isDraggingRef.current = true;
    updateSplitFromClientX(clientX);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      updateSplitFromClientX(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || !e.touches[0]) return;
      updateSplitFromClientX(e.touches[0].clientX);
    };
    const onUp = () => {
      isDraggingRef.current = false;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  const financialModel = useMemo(() => {
    const table: Record<
      StandardKey,
      {
        label: string;
        costPerM2: number;
        marketMultiplier: number;
        elevattaPct: number;
      }
    > = {
      alto: {
        label: "Alto Padrão",
        costPerM2: 4900,
        marketMultiplier: 1.31,
        elevattaPct: 0.075,
      },
      investimento: {
        label: "Investimento / Revenda",
        costPerM2: 4250,
        marketMultiplier: 1.36,
        elevattaPct: 0.09,
      },
      galpao: {
        label: "Galpão / Comercial",
        costPerM2: 2850,
        marketMultiplier: 1.33,
        elevattaPct: 0.125,
      },
    };

    const standards = table[selectedStandard];
    const totalCost = selectedArea * standards.costPerM2;
    const marketValue = Math.round(totalCost * standards.marketMultiplier);
    const equitySpread = marketValue - totalCost;
    const spreadPct = Math.round((equitySpread / totalCost) * 100);
    const elevattaSavings = Math.round(totalCost * standards.elevattaPct);

    const months = [0, 3, 6, 9, 12, 15, 18];
    const sCurve = [0.06, 0.18, 0.36, 0.58, 0.78, 0.92, 1.0];
    const chartData = months.map((m, idx) => ({
      mes: m === 0 ? "Início" : `Mês ${m}`,
      desembolso: Math.round(totalCost * sCurve[idx]),
      mercado: Math.round(marketValue * (0.94 + idx * 0.01)),
    }));

    return {
      label: standards.label,
      totalCost,
      marketValue,
      equitySpread,
      spreadPct,
      elevattaSavings,
      chartData,
    };
  }, [selectedArea, selectedStandard]);

  const openBriefingWithProspectus = () => {
    setFormData((prev) => ({
      ...prev,
      objetivo:
        selectedStandard === "galpao"
          ? "Galpão / Comercial"
          : selectedStandard === "investimento"
          ? "Construir para Investir"
          : "Alto Padrão Residencial",
      area: `${selectedArea} m²`,
      observacoes: `Prospecto simulado (${financialModel.label}, ${selectedArea} m²): Custo est. R$ ${financialModel.totalCost.toLocaleString(
        "pt-BR"
      )} | Valor de mercado est. R$ ${financialModel.marketValue.toLocaleString(
        "pt-BR"
      )}.`,
    }));
    setFormSent(false);
    setDrawerOpen(true);
  };

  return (
    <div className="bg-[#101210] text-[#EFECE6] selection:bg-[#555F54] selection:text-[#EFECE6] overflow-x-clip">
      {/* SITE INTRO (ON LOAD / RELOAD) */}
      <AnimatePresence>
        {showIntro && <SaraxIntro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {/* TOP NAVIGATION */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          mobileMenuOpen
            ? "bg-[#101210] border-b border-[#EFECE6]/10 text-[#EFECE6]"
            : headerTheme === "light"
            ? "bg-[#EFECE6]/90 backdrop-blur-md border-b border-[#1A1D1A]/10 text-[#1A1D1A]"
            : headerTheme === "dark"
            ? "bg-[#101210]/85 backdrop-blur-md border-b border-[#EFECE6]/10 text-[#EFECE6]"
            : headerScrolled
            ? "bg-[#2A3029]/85 backdrop-blur-md border-b border-[#EFECE6]/15 text-[#EFECE6]"
            : "bg-[#2A3029]/80 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none border-b border-[#EFECE6]/10 sm:border-transparent text-[#EFECE6]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 h-14 sm:h-16 flex items-center justify-between">
          <a href="#inicio" className="focus:outline-none">
            <SaraxWordmark
              className="h-5 sm:h-6 w-auto"
              color="currentColor"
            />
          </a>

          <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
            <a href="#atuacao" className="hover:opacity-65 transition-opacity">
              Atuação
            </a>
            <a href="#obra" className="hover:opacity-65 transition-opacity">
              A Obra
            </a>
            <a
              href="#prospecto"
              className="hover:opacity-65 transition-opacity"
            >
              Viabilidade
            </a>
            <a href="#elevatta" className="hover:opacity-65 transition-opacity">
              Elevatta
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <button
              onClick={() => {
                setFormSent(false);
                setDrawerOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium border-b border-current pb-0.5 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>Agendar Viabilidade</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-[#101210] flex flex-col justify-center px-8 gap-8 md:hidden"
          >
            {[
              { label: "Atuação", href: "#atuacao" },
              { label: "A Obra", href: "#obra" },
              { label: "Viabilidade", href: "#prospecto" },
              { label: "Elevatta", href: "#elevatta" },
              { label: "5 Erros", href: "#erros" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-medium tracking-monumental border-b border-[#EFECE6]/12 pb-4"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setFormSent(false);
                setDrawerOpen(true);
              }}
              className="mt-2 self-start text-base font-medium border-b border-[#EFECE6] pb-1"
            >
              Agendar Viabilidade
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1 — HERO */}
      <DepthOfFieldSection
        id="inicio"
        headerTheme="olive"
        className="min-h-screen bg-[#555F54] text-[#EFECE6] overflow-hidden"
      >
        <div className="relative min-h-screen pt-20 sm:pt-24 pb-20 flex flex-col justify-between">
          <HeroWebGLBackdrop />

          <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-7">
                <h1 className="text-[clamp(2.6rem,5.6vw,5.6rem)] font-medium leading-[0.96] tracking-monumental">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 1.0,
                        delay: 0.12,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="block"
                    >
                      Construção estratégica.
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 1.0,
                        delay: 0.24,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="block text-[#EFECE6]/85"
                    >
                      Imóveis que geram lucro.
                    </motion.span>
                  </span>
                </h1>

                <div className="space-y-6 pt-2 max-w-xl">
                  <p className="text-base sm:text-lg text-[#EFECE6]/82 leading-relaxed font-normal">
                    Construção, incorporação e reforma com orçamento fechado,
                    canteiro organizado e fornecimento próprio pela Elevatta
                    Pré-Moldados.
                  </p>
                  <div>
                    <a
                      href="#prospecto"
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium border-b border-[#EFECE6] pb-1.5 hover:opacity-70 transition-opacity"
                    >
                      <span>Comparar construir vs. comprar pronto</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 1.05,
                  delay: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <img
                  src="/images/hero-collage.png"
                  alt="Colagem arquitetônica Sarax — blocos de concreto, escadas helicoidais, arco estrutural e esquadros de engenharia"
                  className="w-full max-w-[520px] lg:max-w-[560px] h-auto object-contain select-none drop-shadow-[0_28px_48px_rgba(16,18,16,0.38)]"
                  draggable={false}
                />
              </motion.div>
            </div>

            <HeroPhotoMask />
          </div>
        </div>
      </DepthOfFieldSection>

      <ProgressiveBlurDivider fromColor="#555F54" toColor="#EFECE6" />

      {/* SECTION 2 — EDITORIAL INDEX */}
      <DepthOfFieldSection
        id="atuacao"
        headerTheme="light"
        onMouseMove={handleIndexMouseMove}
        className="bg-[#EFECE6] text-[#1A1D1A] py-28 sm:py-36"
      >
        <motion.div
          style={{
            x: smoothCursorX,
            y: smoothCursorY,
            rotate: -2.5,
          }}
          animate={{
            opacity: hoveredDiscipline ? 1 : 0,
            scale: hoveredDiscipline ? 1 : 0.92,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="hidden lg:block fixed top-0 left-0 w-72 h-[22rem] pointer-events-none z-50 overflow-hidden shadow-2xl"
        >
          {hoveredDiscipline && (
            <img
              src={hoveredDiscipline.image}
              alt={hoveredDiscipline.name}
              className="w-full h-full object-cover"
            />
          )}
        </motion.div>

        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-24">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.0] tracking-monumental">
                <MaskReveal>
                  Seis frentes integradas sob a mesma gestão.
                </MaskReveal>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-3">
              <p className="text-base text-[#1A1D1A]/70 leading-relaxed max-w-md lg:ml-auto">
                Da escolha do terreno à entrega das chaves ou venda do imóvel.
                Sem terceirizar a responsabilidade pelo prazo nem pelo custo.
              </p>
            </div>
          </div>

          <div className="border-t border-[#1A1D1A]/15">
            {DISCIPLINES.map((item, idx) => (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredDiscipline(item)}
                onMouseLeave={() => setHoveredDiscipline(null)}
                className="group border-b border-[#1A1D1A]/15 py-8 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline transition-colors hover:bg-[#1A1D1A]/[0.025] px-2 sm:px-4"
              >
                <div className="lg:col-span-1 text-sm text-[#1A1D1A]/45 tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-2xl sm:text-4xl font-medium tracking-monumental group-hover:translate-x-2 transition-transform duration-300">
                    {item.name}
                  </h3>
                </div>
                <div className="lg:col-span-3 text-sm font-medium text-[#555F54]">
                  {item.scope}
                </div>
                <div className="lg:col-span-4 text-sm sm:text-base text-[#1A1D1A]/72 leading-relaxed">
                  {item.summary}
                </div>
              </div>
            ))}
          </div>
        </div>
      </DepthOfFieldSection>

      {/* SECTION 3 — DRAG-REVEAL */}
      <DepthOfFieldSection
        id="obra"
        headerTheme="light"
        className="bg-[#EFECE6] text-[#1A1D1A] pb-28 sm:pb-36 pt-6"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <h2 className="text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.0] tracking-monumental">
                <MaskReveal>
                  O que ninguém vê em uma obra, mas decide o resultado.
                </MaskReveal>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#1A1D1A]/70 leading-relaxed">
                Arraste a divisória para comparar a fundação e a marcação
                estrutural em terreno com a residência finalizada.
              </p>
            </div>
          </div>

          <FocusRevealFrame
            dragContainerRef={dragContainerRef}
            onStartDrag={handleStartDrag}
          >
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85"
              alt="Residência finalizada Sarax"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=85"
                alt="Execução estrutural e fundação em canteiro"
                draggable={false}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#101210]/20" />
            </div>

            <div
              className="absolute top-0 bottom-0 w-[1.5px] bg-[#EFECE6] pointer-events-none"
              style={{ left: `${splitPct}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 bg-[#EFECE6] text-[#1A1D1A] flex items-center justify-center shadow-xl text-xs font-semibold tracking-tighter">
                ↔
              </div>
            </div>

            <div className="absolute bottom-5 left-5 bg-[#101210]/75 backdrop-blur-sm text-[#EFECE6] px-3.5 py-2 text-xs sm:text-sm pointer-events-none">
              Fundação, aço e marcação em terreno
            </div>
            <div className="absolute bottom-5 right-5 bg-[#EFECE6]/90 backdrop-blur-sm text-[#1A1D1A] px-3.5 py-2 text-xs sm:text-sm pointer-events-none">
              Entrega final pronta para morar ou vender
            </div>
          </FocusRevealFrame>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12 pt-10 border-t border-[#1A1D1A]/15">
            <div>
              <div className="text-sm font-semibold text-[#555F54] mb-2">
                Fundação e impermeabilização
              </div>
              <p className="text-sm text-[#1A1D1A]/72 leading-relaxed">
                Vigas baldrames protegidas contra umidade ascendente e controle
                de resistência do concreto para evitar patologias futuras.
              </p>
            </div>
            <div>
              <div className="text-sm font-semibold text-[#555F54] mb-2">
                Canteiro limpo e rastreável
              </div>
              <p className="text-sm text-[#1A1D1A]/72 leading-relaxed">
                Obra organizada reduz perdas de material, evita retrabalho da
                equipe e mantém o cronograma andando no ritmo previsto.
              </p>
            </div>
            <div>
              <div className="text-sm font-semibold text-[#555F54] mb-2">
                Acabamento voltado para liquidez
              </div>
              <p className="text-sm text-[#1A1D1A]/72 leading-relaxed">
                Esquadrias, iluminação e revestimentos escolhidos para valorizar
                o imóvel na avaliação bancária e acelerar a venda.
              </p>
            </div>
          </div>
        </div>
      </DepthOfFieldSection>

      <ProgressiveBlurDivider fromColor="#EFECE6" toColor="#101210" />

      {/* SECTION 4 — INVESTOR PROSPECTUS WITH RECHARTS */}
      <DepthOfFieldSection
        id="prospecto"
        headerTheme="dark"
        className="bg-[#101210] text-[#EFECE6] py-28 sm:py-36"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.0] tracking-monumental">
                <MaskReveal>Construir ou comprar pronto?</MaskReveal>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#EFECE6]/68 leading-relaxed">
                Compare o desembolso real de uma obra gerida pela Sarax ao longo
                de 18 meses frente ao valor de mercado de um imóvel equivalente
                pronto.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-b border-[#EFECE6]/12 py-8 mb-12">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs uppercase tracking-[0.14em] text-[#EFECE6]/50">
                Área Construída
              </div>
              <div className="flex flex-wrap gap-6">
                {[140, 220, 320, 450].map((area) => (
                  <button
                    key={area}
                    onClick={() => setSelectedArea(area)}
                    className={`text-xl sm:text-2xl font-medium tabular-nums pb-1 border-b-2 transition-colors cursor-pointer ${
                      selectedArea === area
                        ? "text-[#EFECE6] border-[#B67E4A]"
                        : "text-[#EFECE6]/38 border-transparent hover:text-[#EFECE6]/75"
                    }`}
                  >
                    {area} m²
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs uppercase tracking-[0.14em] text-[#EFECE6]/50">
                Padrão do Empreendimento
              </div>
              <div className="flex flex-wrap gap-6 sm:gap-10">
                {(
                  [
                    { id: "alto", label: "Alto Padrão" },
                    { id: "investimento", label: "Investimento / Revenda" },
                    { id: "galpao", label: "Galpão / Comercial" },
                  ] as { id: StandardKey; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedStandard(tab.id)}
                    className={`text-base sm:text-lg font-medium pb-1 border-b-2 transition-colors cursor-pointer ${
                      selectedStandard === tab.id
                        ? "text-[#EFECE6] border-[#EFECE6]"
                        : "text-[#EFECE6]/40 border-transparent hover:text-[#EFECE6]/75"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="border-b border-[#EFECE6]/10 pb-6">
                <div className="text-xs uppercase tracking-[0.14em] text-[#EFECE6]/50 mb-2">
                  Desembolso Sarax (Custo Real Estimado)
                </div>
                <div className="text-3xl sm:text-4xl font-medium">
                  <AnimatedBRL value={financialModel.totalCost} />
                </div>
              </div>

              <div className="border-b border-[#EFECE6]/10 pb-6">
                <div className="text-xs uppercase tracking-[0.14em] text-[#EFECE6]/50 mb-2">
                  Valor de Mercado (Imóvel Pronto Equivalente)
                </div>
                <div className="text-3xl sm:text-4xl font-medium text-[#EFECE6]/80">
                  <AnimatedBRL value={financialModel.marketValue} />
                </div>
              </div>

              <div className="border-b border-[#EFECE6]/10 pb-6">
                <div className="text-xs uppercase tracking-[0.14em] text-[#B67E4A] mb-2">
                  Margem Patrimonial Projetada (+{financialModel.spreadPct}%)
                </div>
                <div className="text-4xl sm:text-5xl font-medium text-[#EFECE6]">
                  <AnimatedBRL value={financialModel.equitySpread} />
                </div>
                <p className="text-sm text-[#EFECE6]/60 mt-3 leading-relaxed">
                  Inclui economia direta estimada em{" "}
                  <strong className="text-[#EFECE6] font-medium">
                    <AnimatedBRL value={financialModel.elevattaSavings} />
                  </strong>{" "}
                  pelo uso de pré-moldados e blocos da Elevatta.
                </p>
              </div>

              <button
                onClick={openBriefingWithProspectus}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-medium border-b border-[#EFECE6] pb-1.5 hover:opacity-70 transition-opacity cursor-pointer"
              >
                <span>Receber estudo detalhado deste cenário</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 bg-[#151815] p-6 sm:p-8 border border-[#EFECE6]/8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-xs text-[#EFECE6]/65">
                <span>
                  Evolução em 18 meses — Curva de Desembolso vs. Mercado
                </span>
                <div className="flex items-center gap-5">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-[2px] bg-[#EFECE6]/55 inline-block" />
                    Valor Pronto
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-[2px] bg-[#B67E4A] inline-block" />
                    Desembolso Sarax
                  </span>
                </div>
              </div>

              <div className="w-full h-80 sm:h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={financialModel.chartData}
                    margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="saraxCostFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#B67E4A"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="95%"
                          stopColor="#B67E4A"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                      <linearGradient
                        id="marketFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#555F54"
                          stopOpacity={0.32}
                        />
                        <stop
                          offset="95%"
                          stopColor="#555F54"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="2 6"
                      stroke="rgba(239,236,230,0.08)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="mes"
                      stroke="rgba(239,236,230,0.4)"
                      tick={{ fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      stroke="rgba(239,236,230,0.4)"
                      tick={{ fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) =>
                        `R$ ${(v / 1000).toFixed(0)}k`
                      }
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#101210",
                        border: "1px solid rgba(239,236,230,0.16)",
                        color: "#EFECE6",
                        fontSize: "13px",
                      }}
                      formatter={(val: number | string, name: string) => [
                        new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                          maximumFractionDigits: 0,
                        }).format(Number(val)),
                        name === "desembolso"
                          ? "Desembolso Sarax"
                          : "Valor de Mercado",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="mercado"
                      stroke="rgba(239,236,230,0.65)"
                      strokeWidth={1.5}
                      fillOpacity={1}
                      fill="url(#marketFill)"
                    />
                    <Area
                      type="monotone"
                      dataKey="desembolso"
                      stroke="#B67E4A"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#saraxCostFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </DepthOfFieldSection>

      {/* SECTION 5 — ELEVATTA PRÉ-MOLDADOS */}
      <ElevattaHorizontalShowcase />

      <ProgressiveBlurDivider fromColor="#101210" toColor="#EFECE6" />

      {/* SECTION 6 — 5 ERROS */}
      <section
        id="erros"
        data-header-theme="light"
        className="relative bg-[#EFECE6] text-[#1A1D1A] py-28 sm:py-36"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="max-w-3xl mb-16 sm:mb-24 space-y-4">
            <h2 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.0] tracking-monumental">
              <MaskReveal>
                5 erros que encarecem a obra antes mesmo do acabamento.
              </MaskReveal>
            </h2>
            <p className="text-base text-[#1A1D1A]/70 leading-relaxed">
              O que vemos no dia a dia de canteiro e como blindamos o orçamento
              de quem constrói conosco.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {FIVE_ERRORS.map((err, idx) => (
              <ErrorDepthCard
                key={err.num}
                err={err}
                idx={idx}
                isLast={idx === FIVE_ERRORS.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      <ProgressiveBlurDivider fromColor="#EFECE6" toColor="#101210" />

      {/* SECTION 7 — SOBRE & FOOTER */}
      <section
        id="sobre"
        data-header-theme="dark"
        className="relative bg-[#101210] text-[#EFECE6] pt-28 sm:pt-36 pb-14"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-24 border-b border-[#EFECE6]/12">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs uppercase tracking-[0.18em] text-[#B67E4A]">
                Construindo sonhos · Entregando valor
              </div>
              <h2 className="text-[clamp(2.1rem,4.4vw,3.9rem)] font-medium leading-[1.03] tracking-monumental">
                Presença real no canteiro, parceria de verdade com o investidor.
              </h2>
              <p className="text-base sm:text-lg text-[#EFECE6]/72 leading-relaxed">
                Mais do que um casal: uma equipe movida por propósito. Liderada
                pelo engenheiro civil Marcos Antonio Rodrigues de Sousa e pela
                sócia Fabianne Rosa Pereira de Sousa, a Sarax acompanha cada
                etapa da obra de perto — com planejamento rigoroso para evitar
                gastos inesperados e total respeito ao cronograma.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EFECE6]/10 text-xs text-[#EFECE6]/60">
                <div>
                  <div className="text-[#EFECE6] font-medium text-sm">
                    Marcos Antonio R. de Sousa
                  </div>
                  <div>Engenheiro Civil · Sócio Administrador</div>
                </div>
                <div>
                  <div className="text-[#EFECE6] font-medium text-sm">
                    Fabianne Rosa P. de Sousa
                  </div>
                  <div>Sócia · Gestão &amp; Relacionamento</div>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  onClick={() => {
                    setFormSent(false);
                    setDrawerOpen(true);
                  }}
                  className="inline-flex items-center gap-2 text-base font-medium border-b border-[#EFECE6] pb-1.5 hover:opacity-70 transition-opacity cursor-pointer"
                >
                  <span>Conversar sobre o seu terreno ou projeto</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="https://wa.me/5561999723584"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#EFECE6]/75 hover:text-[#EFECE6] transition-colors"
                >
                  <span>WhatsApp (61) 99972-3584</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] overflow-hidden bg-[#1A1D1A]">
                <img
                  src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=85"
                  alt="Acabamento interno contemporâneo Sarax"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden bg-[#1A1D1A] mt-8">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
                  alt="Fachada residencial entregue"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 text-sm text-[#EFECE6]/65">
            <div className="space-y-2">
              <div className="text-[#EFECE6] font-medium">
                Sarax Construtora &amp; Incorporadora
              </div>
              <div>Construção &amp; Reforma estratégica</div>
              <div>Construindo sonhos. Entregando valor.</div>
              <div className="pt-2 text-xs text-[#EFECE6]/50">
                Divisão Industrial: Elevatta Pré-Moldados (Blocos · Pavers ·
                Cobogós · Estruturas)
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[#EFECE6] font-medium">
                Sede Oficial · Brasília - DF
              </div>
              <div className="leading-relaxed">
                Setor SHIS QI 7, Lote B, Comércio Local, Sala 201, Parte C42 —
                Lago Sul, Brasília - DF
              </div>
              <div className="text-xs text-[#EFECE6]/50 tabular-nums">
                CEP 71615-720
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[#EFECE6] font-medium">
                Escritório Comercial · Goiás
              </div>
              <div className="leading-relaxed">
                Parque Esplanada III, Quadra 34, Lote 21, Sala 501 — Valparaíso
                de Goiás - GO
              </div>
            </div>

            <div className="space-y-2 lg:text-right">
              <div className="text-[#EFECE6] font-medium">Contato &amp; Redes</div>
              <a
                href="https://wa.me/5561999723584"
                target="_blank"
                rel="noreferrer"
                className="block text-[#EFECE6] hover:opacity-70 transition-opacity tabular-nums"
              >
                (61) 99972-3584
              </a>
              <a
                href="mailto:sarax.engenharia@gmail.com"
                className="block hover:text-[#EFECE6] transition-colors"
              >
                sarax.engenharia@gmail.com
              </a>
              <div className="flex lg:justify-end gap-4 pt-1">
                <a
                  href="https://instagram.com/sarax_construtora"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#EFECE6] hover:opacity-70 transition-opacity"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/p/Sar%C3%A1x-Construtora-e-Incorporadora-61578417136209/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#EFECE6] hover:opacity-70 transition-opacity"
                >
                  Facebook
                </a>
              </div>
              <button
                onClick={() => {
                  setFormSent(false);
                  setDrawerOpen(true);
                }}
                className="pt-1 hover:text-[#EFECE6] transition-colors cursor-pointer"
              >
                Solicitar Estudo de Viabilidade →
              </button>
            </div>
          </div>

          <div className="pt-4 pb-8">
            <SaraxWordmark
              className="w-full h-auto opacity-95"
              color="#EFECE6"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#EFECE6]/10 text-xs text-[#EFECE6]/45">
            <span>
              © {new Date().getFullYear()} Sarax Construtora e Incorporadora
              LTDA · CNPJ 62.575.888/0001-48
            </span>
            <span>Todos os direitos reservados.</span>
          </div>
        </div>
      </section>

      {/* BRIEFING DRAWER */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-[#101210]/75 backdrop-blur-md flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#EFECE6] text-[#1A1D1A] h-full overflow-y-auto scrollbar-light p-8 sm:p-11 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between pb-8 border-b border-[#1A1D1A]/15">
                  <div>
                    <h3 className="text-3xl font-medium tracking-monumental">
                      Estudo de Viabilidade
                    </h3>
                    <p className="text-sm text-[#1A1D1A]/65 mt-1">
                      Atendimento direto com nossa engenharia.
                    </p>
                  </div>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="p-2 hover:opacity-60 cursor-pointer"
                    aria-label="Fechar"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {!formSent ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const msg = [
                        "Olá, equipe Sarax! Gostaria de solicitar um Estudo de Viabilidade.",
                        `• Nome: ${formData.nome}`,
                        `• WhatsApp: ${formData.whatsapp}`,
                        `• Objetivo: ${formData.objetivo}`,
                        `• Área estimada: ${formData.area}`,
                        `• Terreno: ${formData.terreno}`,
                        formData.observacoes
                          ? `• Detalhes: ${formData.observacoes}`
                          : "",
                      ]
                        .filter(Boolean)
                        .join("\n");
                      window.open(
                        `https://wa.me/5561999723584?text=${encodeURIComponent(
                          msg
                        )}`,
                        "_blank",
                        "noopener,noreferrer"
                      );
                      setFormSent(true);
                    }}
                    className="space-y-6 mt-8"
                  >
                    <div>
                      <label className="text-xs uppercase tracking-[0.12em] text-[#1A1D1A]/55 block mb-2">
                        Objetivo
                      </label>
                      <select
                        value={formData.objetivo}
                        onChange={(e) =>
                          setFormData({ ...formData, objetivo: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-[#1A1D1A]/30 py-2.5 text-base focus:outline-none focus:border-[#1A1D1A]"
                      >
                        <option>Construir para Investir</option>
                        <option>Alto Padrão Residencial</option>
                        <option>Galpão / Comercial</option>
                        <option>Reforma Estratégica</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs uppercase tracking-[0.12em] text-[#1A1D1A]/55 block mb-2">
                          Área Estimada
                        </label>
                        <input
                          type="text"
                          value={formData.area}
                          onChange={(e) =>
                            setFormData({ ...formData, area: e.target.value })
                          }
                          className="w-full bg-transparent border-b border-[#1A1D1A]/30 py-2 text-base focus:outline-none focus:border-[#1A1D1A]"
                        />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-[0.12em] text-[#1A1D1A]/55 block mb-2">
                          Terreno
                        </label>
                        <select
                          value={formData.terreno}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              terreno: e.target.value,
                            })
                          }
                          className="w-full bg-transparent border-b border-[#1A1D1A]/30 py-2 text-base focus:outline-none focus:border-[#1A1D1A]"
                        >
                          <option>Já possuo terreno</option>
                          <option>Buscando terreno</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs uppercase tracking-[0.12em] text-[#1A1D1A]/55 block mb-2">
                        Seu Nome
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nome completo"
                        value={formData.nome}
                        onChange={(e) =>
                          setFormData({ ...formData, nome: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-[#1A1D1A]/30 py-2 text-base focus:outline-none focus:border-[#1A1D1A]"
                      />
                    </div>

                    <div>
                      <label className="text-xs uppercase tracking-[0.12em] text-[#1A1D1A]/55 block mb-2">
                        WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(00) 90000-0000"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-[#1A1D1A]/30 py-2 text-base focus:outline-none focus:border-[#1A1D1A]"
                      />
                    </div>

                    <div>
                      <label className="text-xs uppercase tracking-[0.12em] text-[#1A1D1A]/55 block mb-2">
                        Detalhes do Projeto
                      </label>
                      <textarea
                        rows={3}
                        value={formData.observacoes}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            observacoes: e.target.value,
                          })
                        }
                        placeholder="Localização do terreno, prazo desejado ou dúvidas..."
                        className="w-full bg-transparent border-b border-[#1A1D1A]/30 py-2 text-base focus:outline-none focus:border-[#1A1D1A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#1A1D1A] text-[#EFECE6] py-4 text-sm font-medium tracking-wide hover:bg-[#555F54] transition-colors cursor-pointer"
                    >
                      Enviar Briefing para Engenharia
                    </button>
                  </form>
                ) : (
                  <div className="mt-12 space-y-6">
                    <h4 className="text-2xl font-medium tracking-monumental">
                      Solicitação pronta no WhatsApp.
                    </h4>
                    <p className="text-base text-[#1A1D1A]/72 leading-relaxed">
                      Abrimos o WhatsApp da engenharia Sarax com os dados do seu
                      projeto ({formData.objetivo}, {formData.area}). Caso a
                      janela não tenha aberto automaticamente, clique abaixo ou
                      envie para{" "}
                      <a
                        href="mailto:sarax.engenharia@gmail.com"
                        className="underline text-[#1A1D1A]"
                      >
                        sarax.engenharia@gmail.com
                      </a>
                      .
                    </p>
                    <div className="flex flex-wrap items-center gap-6">
                      <a
                        href={`https://wa.me/5561999723584?text=${encodeURIComponent(
                          [
                            "Olá, equipe Sarax! Gostaria de solicitar um Estudo de Viabilidade.",
                            `• Nome: ${formData.nome}`,
                            `• WhatsApp: ${formData.whatsapp}`,
                            `• Objetivo: ${formData.objetivo}`,
                            `• Área estimada: ${formData.area}`,
                            `• Terreno: ${formData.terreno}`,
                            formData.observacoes
                              ? `• Detalhes: ${formData.observacoes}`
                              : "",
                          ]
                            .filter(Boolean)
                            .join("\n")
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1A1D1A] text-[#EFECE6] px-5 py-3 text-sm font-medium hover:bg-[#555F54] transition-colors"
                      >
                        <span>Abrir WhatsApp (61) 99972-3584</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => setDrawerOpen(false)}
                        className="border-b border-[#1A1D1A] pb-1 text-sm font-medium cursor-pointer"
                      >
                        Voltar para o site
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
