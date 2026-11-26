import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Code2, Cpu, Globe, Layers, Rocket, Shield,
  Zap, Github, Twitter, Linkedin, Mail,
  ChevronDown, Terminal, Binary, Database,
  Wifi, Cloud, GitBranch, Star, ArrowRight,
  Monitor, Smartphone, Server
} from 'lucide-react';

// ─── Typing Effect Hook ───
function useTypingEffect(texts: string[], typingSpeed = 80, deletingSpeed = 40, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentText) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentText.substring(0, displayText.length - 1)
            : currentText.substring(0, displayText.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, textIndex, isDeleting, texts, typingSpeed, deletingSpeed, pauseTime]);

  return displayText;
}

// ─── Particle Background ───
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${p.opacity})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.05 * (1 - dist / 150)})`;
            ctx.stroke();
          }
        }
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
}

// ─── Navigation ───
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#about', label: 'О нас' },
    { href: '#team', label: 'Команда' },
    { href: '#tech', label: 'Технологии' },
    { href: '#projects', label: 'Проекты' },
    { href: '#contact', label: 'Контакты' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark-900/80 backdrop-blur-xl border-b border-cyan-500/10' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#"
          className="flex items-center gap-2 text-xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            SkyMunky
          </span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block px-5 py-2 rounded-full border border-cyan-500/30 text-cyan-400 text-sm hover:bg-cyan-500/10 transition-all duration-300"
        >
          Связаться
        </motion.button>

        <button
          className="md:hidden text-gray-400"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <Terminal className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-800/95 backdrop-blur-xl border-b border-cyan-500/10"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── Hero Section ───
function HeroSection() {
  const typedText = useTypingEffect([
    'Разрабатываем будущее',
    'Создаём инновации',
    'Кодим мечты',
    'Трансформируем идеи',
  ]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl float-animation" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl float-animation-delayed" />

      {/* Orbiting elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
        <div className="absolute inset-0 rounded-full border border-cyan-500/10" />
        <div className="absolute inset-8 rounded-full border border-purple-500/10" />
        <div className="absolute inset-16 rounded-full border border-cyan-500/5" />
        <div className="orbit absolute top-1/2 left-1/2">
          <div className="w-3 h-3 bg-cyan-400 rounded-full pulse-glow" />
        </div>
        <div className="orbit-reverse absolute top-1/2 left-1/2">
          <div className="w-2 h-2 bg-purple-400 rounded-full pulse-glow" />
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-sm">
            <Zap className="w-4 h-4" />
            Команда цифровых инноваторов
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            Мы —{' '}
          </span>
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animated-gradient neon-text">
            SkyMunky
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 mb-4 h-10"
        >
          <span className="text-cyan-400 font-mono">{'>'}</span>{' '}
          <span>{typedText}</span>
          <span className="cursor-blink text-cyan-400">▊</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-500 max-w-2xl mx-auto mb-10 text-lg"
        >
          Мы объединяем передовые технологии, креативный дизайн и инженерное мастерство
          для создания цифровых продуктов нового поколения
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#team"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium flex items-center gap-2 justify-center shadow-lg shadow-cyan-500/25"
          >
            Наша команда
            <ArrowRight className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full border border-gray-700 text-gray-300 font-medium hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300 flex items-center gap-2 justify-center"
          >
            <Terminal className="w-4 h-4" />
            Наши проекты
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-cyan-400/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── About Section ───
function AboutSection() {
  const stats = [
    { value: '5+', label: 'Лет опыта' },
    { value: '50+', label: 'Проектов' },
    { value: '12', label: 'Экспертов' },
    { value: '99%', label: 'Довольных клиентов' },
  ];

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm mb-4 block">// О НАС</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Больше, чем просто команда
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            SkyMunky — это синергия талантов, где каждый участник привносит уникальный
            взгляд на решение сложных технологических задач
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl" />
              <div className="relative bg-dark-800/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 neon-border">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-gray-500 text-xs ml-2 font-mono">skymunky.ts</span>
                </div>
                <pre className="text-sm font-mono overflow-x-auto">
                  <code>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-cyan-400">skymunky</span>{' '}
                    <span className="text-gray-400">=</span> {'{\n'}
                    {'  '}<span className="text-green-400">mission</span>
                    <span className="text-gray-400">:</span>{' '}
                    <span className="text-yellow-300">"Инновации через код"</span>,{'\n'}
                    {'  '}<span className="text-green-400">stack</span>
                    <span className="text-gray-400">:</span> [
                    <span className="text-yellow-300">"React"</span>,{' '}
                    <span className="text-yellow-300">"Node.js"</span>,{' '}
                    <span className="text-yellow-300">"AI/ML"</span>],{'\n'}
                    {'  '}<span className="text-green-400">passion</span>
                    <span className="text-gray-400">:</span>{' '}
                    <span className="text-orange-400">Infinity</span>,{'\n'}
                    {'  '}<span className="text-green-400">coffee</span>
                    <span className="text-gray-400">:</span>{' '}
                    <span className="text-orange-400">true</span>,{'\n'}
                    {'  '}<span className="text-green-400">deploy</span>
                    <span className="text-gray-400">: () =&gt; </span>
                    <span className="text-yellow-300">"🚀 to production"</span>,{'\n'}
                    {'};'}
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-dark-800/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 text-center card-hover"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Team Section ───
function TeamSection() {
  const team = [
    {
      name: 'Алекс Волков',
      role: 'CEO & Founder',
      description: 'Архитектор идей. 10+ лет в разработке масштабных систем.',
      icon: <Rocket className="w-8 h-8" />,
      gradient: 'from-cyan-500 to-blue-500',
      skills: ['Strategy', 'Architecture', 'Leadership'],
    },
    {
      name: 'Мия Чен',
      role: 'Lead Developer',
      description: 'Full-stack маг. Превращает сложные задачи в элегантные решения.',
      icon: <Code2 className="w-8 h-8" />,
      gradient: 'from-purple-500 to-pink-500',
      skills: ['React', 'Node.js', 'TypeScript'],
    },
    {
      name: 'Дэн Козловский',
      role: 'UI/UX Designer',
      description: 'Визуальный перфекционист. Каждый пиксель на своём месте.',
      icon: <Layers className="w-8 h-8" />,
      gradient: 'from-pink-500 to-rose-500',
      skills: ['Figma', 'Motion', 'Design Systems'],
    },
    {
      name: 'Сара Новак',
      role: 'AI/ML Engineer',
      description: 'Укротитель нейросетей. Делает машины умнее каждый день.',
      icon: <Cpu className="w-8 h-8" />,
      gradient: 'from-green-500 to-emerald-500',
      skills: ['Python', 'TensorFlow', 'NLP'],
    },
    {
      name: 'Макс Стром',
      role: 'DevOps Engineer',
      description: 'Хранитель инфраструктуры. 99.99% uptime — его визитная карточка.',
      icon: <Server className="w-8 h-8" />,
      gradient: 'from-orange-500 to-amber-500',
      skills: ['AWS', 'Docker', 'Kubernetes'],
    },
    {
      name: 'Лина Рей',
      role: 'Frontend Developer',
      description: 'Создаёт интерфейсы, в которые влюбляются пользователи.',
      icon: <Monitor className="w-8 h-8" />,
      gradient: 'from-indigo-500 to-violet-500',
      skills: ['Vue', 'React', 'Animation'],
    },
  ];

  return (
    <section id="team" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm mb-4 block">// КОМАНДА</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Люди, которые создают магию
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Каждый участник нашей команды — эксперт в своей области, объединённый
            общей страстью к технологиям
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl"
                style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}
              />
              <div className="relative bg-dark-800/70 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 h-full hover:border-gray-700 transition-all duration-500 overflow-hidden">
                {/* Background decoration */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${member.gradient} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${member.gradient} flex items-center justify-center mb-4 text-white shadow-lg`}>
                    {member.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className={`text-sm font-medium bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-3`}>
                    {member.role}
                  </p>
                  <p className="text-gray-400 text-sm mb-4">{member.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-dark-700 border border-gray-700 text-xs text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tech Stack Section ───
function TechSection() {
  const technologies = [
    { name: 'React', icon: <Code2 className="w-6 h-6" />, category: 'Frontend' },
    { name: 'TypeScript', icon: <Binary className="w-6 h-6" />, category: 'Language' },
    { name: 'Node.js', icon: <Server className="w-6 h-6" />, category: 'Backend' },
    { name: 'Python', icon: <Cpu className="w-6 h-6" />, category: 'AI/ML' },
    { name: 'Docker', icon: <Cloud className="w-6 h-6" />, category: 'DevOps' },
    { name: 'PostgreSQL', icon: <Database className="w-6 h-6" />, category: 'Database' },
    { name: 'AWS', icon: <Cloud className="w-6 h-6" />, category: 'Cloud' },
    { name: 'Git', icon: <GitBranch className="w-6 h-6" />, category: 'Tools' },
    { name: 'Figma', icon: <Layers className="w-6 h-6" />, category: 'Design' },
    { name: 'Kubernetes', icon: <Shield className="w-6 h-6" />, category: 'Orchestration' },
    { name: 'GraphQL', icon: <Globe className="w-6 h-6" />, category: 'API' },
    { name: 'Redis', icon: <Zap className="w-6 h-6" />, category: 'Cache' },
  ];

  return (
    <section id="tech" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm mb-4 block">// ТЕХНОЛОГИИ</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Наш технологический стек
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Мы используем самые современные инструменты и технологии для создания
            надёжных и масштабируемых решений
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group bg-dark-800/50 backdrop-blur-sm border border-gray-800 rounded-xl p-5 text-center card-hover cursor-pointer"
            >
              <div className="text-gray-400 group-hover:text-cyan-400 transition-colors duration-300 mb-3 flex justify-center">
                {tech.icon}
              </div>
              <div className="font-medium text-white text-sm mb-1">{tech.name}</div>
              <div className="text-xs text-gray-500">{tech.category}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Projects Section ───
function ProjectsSection() {
  const projects = [
    {
      title: 'NeuroFlow',
      description: 'AI-платформа для автоматизации бизнес-процессов с использованием машинного обучения',
      tags: ['AI/ML', 'Python', 'React'],
      gradient: 'from-cyan-500 to-blue-600',
      icon: <Cpu className="w-10 h-10" />,
    },
    {
      title: 'CloudSync Pro',
      description: 'Облачная инфраструктура для enterprise-решений с 99.99% uptime',
      tags: ['AWS', 'Kubernetes', 'Go'],
      gradient: 'from-purple-500 to-pink-600',
      icon: <Cloud className="w-10 h-10" />,
    },
    {
      title: 'DataPulse',
      description: 'Real-time аналитическая панель для мониторинга бизнес-метрик',
      tags: ['React', 'D3.js', 'WebSocket'],
      gradient: 'from-green-500 to-emerald-600',
      icon: <Database className="w-10 h-10" />,
    },
  ];

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm mb-4 block">// ПРОЕКТЫ</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Наши ключевые проекты
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Каждый проект — это вызов, который мы принимаем с энтузиазмом
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl blur-xl"
                style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}
              />
              <div className="relative bg-dark-800/70 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full hover:border-gray-700 transition-all duration-500">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-6 text-white shadow-lg`}>
                  {project.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-dark-700 border border-gray-700 text-xs text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ───
function ContactSection() {
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-cyan-400 font-mono text-sm mb-4 block">// КОНТАКТЫ</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Давайте создадим что-то великое
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-10">
            Готовы обсудить ваш проект? Мы всегда открыты для новых идей и сотрудничества
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-dark-800/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 md:p-12 neon-border"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="text-left">
              <label className="text-sm text-gray-400 mb-2 block">Имя</label>
              <input
                type="text"
                placeholder="Ваше имя"
                className="w-full bg-dark-700 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
            <div className="text-left">
              <label className="text-sm text-gray-400 mb-2 block">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-dark-700 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
          </div>
          <div className="text-left mb-6">
            <label className="text-sm text-gray-400 mb-2 block">Сообщение</label>
            <textarea
              rows={4}
              placeholder="Расскажите о вашем проекте..."
              className="w-full bg-dark-700 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full md:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium shadow-lg shadow-cyan-500/25 flex items-center gap-2 justify-center"
          >
            <Mail className="w-4 h-4" />
            Отправить сообщение
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center gap-6 mt-10"
        >
          {[
            { icon: <Github className="w-5 h-5" />, label: 'GitHub' },
            { icon: <Twitter className="w-5 h-5" />, label: 'Twitter' },
            { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn' },
            { icon: <Mail className="w-5 h-5" />, label: 'Email' },
          ].map((social) => (
            <motion.a
              key={social.label}
              href="#"
              whileHover={{ scale: 1.2, y: -3 }}
              className="w-12 h-12 rounded-full bg-dark-800 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
            <Rocket className="w-4 h-4 text-white" />
          </div>
          <span className="text-gray-400 text-sm">
            © 2024 <span className="text-cyan-400">SkyMunky</span>. Все права защищены.
          </span>
        </div>
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <span className="font-mono text-xs">{'<built with'}</span>
          <Star className="w-3 h-3 text-yellow-400" />
          <span className="font-mono text-xs">{'and'}</span>
          <Zap className="w-3 h-3 text-cyan-400" />
          <span className="font-mono text-xs">{'/>'}</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ───
export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ParticleField />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TeamSection />
      <TechSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
