import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  Code2, Cpu, Globe, Layers, Rocket, Shield,
  Zap, Github, Twitter, Linkedin, Mail,
  ChevronDown, Terminal, ArrowRight, ArrowUpRight,
  Monitor, Smartphone, Server, Menu, X,
  ChevronRight, Star, Users, Award, Target, Cloud
} from 'lucide-react';

// ─── useMediaQuery ───
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);
  return matches;
}

// ─── Navbar ───
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#about', label: 'О нас' },
    { href: '#team', label: 'Команда' },
    { href: '#tech', label: 'Стек' },
    { href: '#projects', label: 'Проекты' },
    { href: '#contact', label: 'Контакты' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold tracking-tight">SM</span>
            </div>
            <span className="font-semibold text-text-primary tracking-tight text-lg">SkyMunky</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Начать проект
            </motion.a>
          </div>

          <button
            className="md:hidden w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-5 h-5 text-text-primary" />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-semibold text-text-primary">Меню</span>
                  <button onClick={() => setMobileOpen(false)} className="w-8 h-8 flex items-center justify-center">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="flex flex-col gap-1">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-surface-alt rounded-lg transition-all"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-8 pt-8 border-t border-border">
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full px-4 py-3 bg-black text-white text-center text-sm font-medium rounded-lg"
                  >
                    Начать проект
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero Section ───
function HeroSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background grid - desktop only */}
      {!isMobile && (
        <div className="absolute inset-0 grid-pattern opacity-50" />
      )}

      {/* Subtle gradient orb - desktop */}
      {!isMobile && (
        <>
          <div className="absolute top-20 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-gray-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-gray-50 to-transparent rounded-full blur-3xl opacity-40" />
        </>
      )}

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        {isMobile ? (
          /* ─── Mobile Hero ─── */
          <div className="py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-alt border border-border rounded-full text-xs text-text-secondary">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Принимаем новые проекты
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-text-primary leading-[1.1] mb-4"
            >
              Создаём
              <br />
              <span className="gradient-text">цифровые</span>
              <br />
              продукты
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary text-base leading-relaxed mb-8 max-w-sm"
            >
              Команда инженеров и дизайнеров, которая превращает сложные задачи в простые и красивые решения.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-3 mb-12"
            >
              <a href="#contact" className="flex-1 px-5 py-3.5 bg-black text-white text-sm font-medium rounded-xl text-center">
                Обсудить проект
              </a>
              <a href="#projects" className="flex-1 px-5 py-3.5 border border-border text-text-primary text-sm font-medium rounded-xl text-center hover:bg-surface-alt transition-colors">
                Проекты
              </a>
            </motion.div>

            {/* Mobile: Compact stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-3"
            >
              {[
                { value: '50+', label: 'Проектов' },
                { value: '5 лет', label: 'На рынке' },
                { value: '12', label: 'Экспертов' },
              ].map((stat) => (
                <div key={stat.label} className="bg-surface-alt rounded-xl p-4 text-center border border-border-light">
                  <div className="text-xl font-bold text-text-primary">{stat.value}</div>
                  <div className="text-xs text-text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Mobile: Tech icons row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex items-center justify-center gap-6 text-text-muted"
            >
              <span className="text-xs text-text-muted">Стек:</span>
              {[Code2, Server, Cpu, Cloud].map((Icon, i) => (
                <Icon key={i} className="w-5 h-5 opacity-40" />
              ))}
            </motion.div>
          </div>
        ) : (
          /* ─── Desktop Hero ─── */
          <div className="py-24 md:py-32">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-alt border border-border rounded-full text-sm text-text-secondary">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  Принимаем новые проекты на Q1 2025
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-6xl lg:text-7xl font-bold tracking-tight text-text-primary leading-[1.05] mb-6"
              >
                Создаём цифровые
                <br />
                продукты, которые
                <br />
                <span className="gradient-text">меняют индустрии</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-text-secondary leading-relaxed mb-10 max-w-xl"
              >
                SkyMunky — команда инженеров, дизайнеров и стратегов. Мы проектируем и разрабатываем
                технологические решения для бизнеса, который стремится вперёд.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-4 mb-16"
              >
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3.5 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  Начать проект
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3.5 border border-border text-text-primary text-sm font-medium rounded-xl hover:bg-surface-alt transition-colors"
                >
                  Смотреть работы
                </motion.a>
              </motion.div>

              {/* Desktop: Stats + Trusted */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex items-center gap-12"
              >
                <div className="flex items-center gap-8">
                  {[
                    { value: '50+', label: 'Проектов' },
                    { value: '5 лет', label: 'Опыта' },
                    { value: '99%', label: 'NPS' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
                      <div className="text-xs text-text-muted mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="h-12 w-px bg-border" />
                <div>
                  <div className="text-xs text-text-muted mb-2">Нам доверяют</div>
                  <div className="flex items-center gap-3">
                    {['TechCorp', 'InnoLab', 'DataFlow'].map((name) => (
                      <div key={name} className="px-3 py-1.5 bg-surface-alt border border-border rounded-md text-xs text-text-secondary font-medium">
                        {name}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>

      {/* Scroll indicator - desktop only */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5 text-text-muted" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

// ─── About Section ───
function AboutSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  if (isMobile) {
    return (
      <section id="about" className="py-20 px-6 bg-surface-alt border-y border-border">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 block">О команде</span>
            <h2 className="text-3xl font-bold tracking-tight text-text-primary mb-4">
              Инженерный подход к каждому проекту
            </h2>
            <p className="text-text-secondary leading-relaxed mb-8">
              Мы не просто пишем код — мы решаем бизнес-задачи. Каждый проект начинается с глубокого анализа,
              чёткой архитектуры и прозрачного процесса разработки.
            </p>
          </motion.div>

          {/* Mobile: Vertical list of values */}
          <div className="space-y-3">
            {[
              { icon: <Target className="w-5 h-5" />, title: 'Фокус на результат', desc: 'Измеримые метрики и KPI' },
              { icon: <Shield className="w-5 h-5" />, title: 'Надёжность', desc: '99.99% uptime наших решений' },
              { icon: <Zap className="w-5 h-5" />, title: 'Скорость', desc: 'Итерации каждые 2 недели' },
              { icon: <Users className="w-5 h-5" />, title: 'Партнёрство', desc: 'Работаем как часть вашей команды' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-4 p-4 bg-white rounded-xl border border-border"
              >
                <div className="w-10 h-10 bg-surface-alt rounded-lg flex items-center justify-center text-text-primary shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="font-medium text-text-primary text-sm">{item.title}</div>
                  <div className="text-xs text-text-muted mt-0.5">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 block">О команде</span>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-6 leading-tight">
              Инженерный подход<br />к каждому проекту
            </h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              Мы не просто пишем код — мы решаем бизнес-задачи. Каждый проект начинается с глубокого анализа,
              чёткой архитектуры и прозрачного процесса разработки.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: <Target className="w-5 h-5" />, title: 'Фокус на результат', desc: 'Измеримые метрики и KPI для каждого проекта' },
              { icon: <Shield className="w-5 h-5" />, title: 'Надёжность', desc: '99.99% uptime и отказоустойчивая архитектура' },
              { icon: <Zap className="w-5 h-5" />, title: 'Скорость', desc: 'Двухнедельные спринты с демо результатов' },
              { icon: <Users className="w-5 h-5" />, title: 'Партнёрство', desc: 'Интегрируемся в вашу команду и процессы' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="p-5 bg-surface-alt border border-border rounded-xl card-subtle"
              >
                <div className="w-10 h-10 bg-white border border-border rounded-lg flex items-center justify-center text-text-primary mb-3">
                  {item.icon}
                </div>
                <div className="font-medium text-text-primary text-sm mb-1">{item.title}</div>
                <div className="text-xs text-text-muted leading-relaxed">{item.desc}</div>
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
  const isMobile = useMediaQuery('(max-width: 768px)');
  const scrollRef = useRef<HTMLDivElement>(null);

  const team = [
    { name: 'Алекс Волков', role: 'CEO & Founder', bio: 'Архитектор систем с 10-летним опытом. Строит команды и продукты.', initials: 'АВ' },
    { name: 'Мия Чен', role: 'Lead Developer', bio: 'Full-stack инженер. Превращает сложное в элегантное.', initials: 'МЧ' },
    { name: 'Дэн Козловский', role: 'UI/UX Designer', bio: 'Перфекционист интерфейсов. Каждый пиксель обоснован.', initials: 'ДК' },
    { name: 'Сара Новак', role: 'AI/ML Engineer', bio: 'Специалист по нейросетям. Делает данные полезными.', initials: 'СН' },
    { name: 'Макс Стром', role: 'DevOps Lead', bio: 'Хранитель инфраструктуры. Автоматизирует всё.', initials: 'МС' },
    { name: 'Лина Рей', role: 'Frontend Dev', bio: 'Создаёт интерфейсы, которыми приятно пользоваться.', initials: 'ЛР' },
  ];

  if (isMobile) {
    return (
      <section id="team" className="py-20 overflow-hidden">
        <div className="px-6 mb-8">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 block"
          >
            Команда
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-text-primary"
          >
            Люди за кодом
          </motion.h2>
        </div>

        {/* Mobile: Horizontal scroll carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-snap-x no-scrollbar px-6 pb-4 fade-edges"
        >
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="scroll-snap-center shrink-0 w-64 bg-surface-alt border border-border rounded-2xl p-5"
            >
              <div className="w-14 h-14 bg-white border border-border rounded-xl flex items-center justify-center mb-4">
                <span className="text-sm font-bold text-text-primary">{member.initials}</span>
              </div>
              <h3 className="font-semibold text-text-primary text-sm">{member.name}</h3>
              <p className="text-xs text-text-muted mt-0.5 mb-3">{member.role}</p>
              <p className="text-xs text-text-secondary leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="flex items-center justify-center gap-2 mt-4 text-text-muted">
          <ChevronRight className="w-4 h-4" />
          <span className="text-xs">Листайте</span>
        </div>
      </section>
    );
  }

  return (
    <section id="team" className="py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 block">Команда</span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
            Люди за кодом
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 bg-surface-alt border border-border rounded-2xl card-subtle"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-white border border-border rounded-xl flex items-center justify-center shrink-0 group-hover:border-gray-300 transition-colors">
                  <span className="text-sm font-bold text-text-primary">{member.initials}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{member.name}</h3>
                  <p className="text-sm text-text-muted mt-0.5">{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary mt-4 leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tech Section ───
function TechSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const techCategories = [
    {
      title: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
      title: 'Backend',
      items: ['Node.js', 'Python', 'Go', 'GraphQL'],
    },
    {
      title: 'Инфраструктура',
      items: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    },
    {
      title: 'Данные',
      items: ['PostgreSQL', 'Redis', 'Elasticsearch', 'Kafka'],
    },
  ];

  if (isMobile) {
    return (
      <section id="tech" className="py-20 px-6 bg-surface-alt border-y border-border">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 block">Технологии</span>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary mb-3">Наш стек</h2>
          <p className="text-sm text-text-secondary">Инструменты, которым мы доверяем</p>
        </motion.div>

        <div className="space-y-4">
          {techCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="bg-white rounded-xl border border-border p-4"
            >
              <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">{cat.title}</div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 bg-surface-alt border border-border-light rounded-lg text-xs text-text-primary font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="tech" className="py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 block">Технологии</span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Наш стек
          </h2>
          <p className="text-text-secondary text-lg max-w-xl">
            Мы выбираем инструменты осознанно — те, что доказали свою надёжность в продакшене.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="p-6 bg-surface-alt border border-border rounded-2xl"
            >
              <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">{cat.title}</div>
              <div className="space-y-2">
                {cat.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-text-primary"
                  >
                    <div className="w-1 h-1 bg-text-muted rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Projects Section ───
function ProjectsSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const projects = [
    {
      title: 'NeuroFlow',
      category: 'AI / Machine Learning',
      description: 'Платформа автоматизации бизнес-процессов на базе ML. Сокращение ручных операций на 70%.',
      metrics: '70% автоматизация',
      year: '2024',
    },
    {
      title: 'CloudSync Pro',
      category: 'Cloud Infrastructure',
      description: 'Мультиоблачная инфраструктура для enterprise-клиента с гео-репликацией.',
      metrics: '99.99% uptime',
      year: '2024',
    },
    {
      title: 'DataPulse',
      category: 'Analytics Platform',
      description: 'Real-time дашборд для мониторинга 200+ бизнес-метрик с предиктивной аналитикой.',
      metrics: '200+ метрик',
      year: '2023',
    },
    {
      title: 'FinTrack',
      category: 'Fintech',
      description: 'Платёжная система нового поколения с поддержкой криптовалют и мгновенными транзакциями.',
      metrics: '< 200ms latency',
      year: '2023',
    },
  ];

  if (isMobile) {
    return (
      <section id="projects" className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 block">Проекты</span>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary">Избранные работы</h2>
        </motion.div>

        <div className="space-y-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface-alt border border-border rounded-xl p-5"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-text-primary">{project.title}</h3>
                  <p className="text-xs text-text-muted mt-0.5">{project.category}</p>
                </div>
                <span className="text-xs text-text-muted bg-white px-2 py-1 rounded border border-border-light">
                  {project.year}
                </span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-3">{project.description}</p>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-border rounded-md text-xs font-medium text-text-primary">
                <Star className="w-3 h-3" />
                {project.metrics}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 block">Проекты</span>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
              Избранные работы
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors">
            Все проекты <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-8 bg-surface-alt border border-border rounded-2xl card-subtle cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs text-text-muted font-medium">{project.category}</span>
                  <h3 className="text-xl font-semibold text-text-primary mt-1 group-hover:text-black transition-colors">
                    {project.title}
                  </h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-text-primary transition-colors" />
              </div>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">{project.description}</p>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-border rounded-lg text-xs font-medium text-text-primary">
                  <Star className="w-3 h-3" />
                  {project.metrics}
                </span>
                <span className="text-xs text-text-muted">{project.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Process Section (Desktop: timeline, Mobile: compact) ───
function ProcessSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const steps = [
    { num: '01', title: 'Аналитика', desc: 'Глубокое погружение в бизнес-задачу, исследование рынка и пользователей' },
    { num: '02', title: 'Проектирование', desc: 'Архитектура решения, прототипы, техническая спецификация' },
    { num: '03', title: 'Разработка', desc: 'Итеративная разработка с демо каждые 2 недели' },
    { num: '04', title: 'Запуск', desc: 'Деплой, мониторинг, оптимизация и поддержка' },
  ];

  if (isMobile) {
    return (
      <section className="py-20 px-6 bg-surface-alt border-y border-border">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 block">Процесс</span>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary">Как мы работаем</h2>
        </motion.div>

        <div className="space-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-4 py-4 border-b border-border last:border-0"
            >
              <span className="text-xs font-mono text-text-muted mt-1 shrink-0">{step.num}</span>
              <div>
                <div className="font-medium text-text-primary text-sm">{step.title}</div>
                <div className="text-xs text-text-muted mt-1 leading-relaxed">{step.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 block">Процесс</span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
            Как мы работаем
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative p-6 border-l border-border first:border-l-0 md:first:border-l md:last:border-r"
            >
              <span className="text-xs font-mono text-text-muted">{step.num}</span>
              <h3 className="text-lg font-semibold text-text-primary mt-3 mb-2">{step.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ───
function ContactSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  if (isMobile) {
    return (
      <section id="contact" className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 block">Контакты</span>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary mb-3">
            Давайте обсудим
          </h2>
          <p className="text-sm text-text-secondary mb-8">
            Расскажите о вашем проекте — мы ответим в течение 24 часов.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Имя"
            className="w-full px-4 py-3.5 bg-surface-alt border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gray-400 transition-colors"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3.5 bg-surface-alt border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gray-400 transition-colors"
          />
          <textarea
            rows={4}
            placeholder="Опишите ваш проект..."
            className="w-full px-4 py-3.5 bg-surface-alt border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gray-400 transition-colors resize-none"
          />
          <button className="w-full py-3.5 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
            Отправить
          </button>
        </motion.div>

        {/* Mobile: Contact info cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 grid grid-cols-2 gap-3"
        >
          {[
            { icon: <Mail className="w-4 h-4" />, label: 'Email', value: 'hi@skymunky.dev' },
            { icon: <Globe className="w-4 h-4" />, label: 'Сайт', value: 'skymunky.dev' },
          ].map((item) => (
            <div key={item.label} className="p-3 bg-surface-alt border border-border rounded-xl text-center">
              <div className="flex items-center justify-center gap-1.5 text-text-muted mb-1">
                {item.icon}
                <span className="text-xs">{item.label}</span>
              </div>
              <div className="text-xs font-medium text-text-primary">{item.value}</div>
            </div>
          ))}
        </motion.div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 block">Контакты</span>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-6">
              Давайте обсудим<br />ваш проект
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-8">
              Расскажите о вашей задаче — мы предложим оптимальное решение и оценим сроки.
              Отвечаем в течение 24 часов.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-surface-alt border border-border rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-text-secondary" />
                </div>
                <div>
                  <div className="text-xs text-text-muted">Email</div>
                  <div className="text-sm font-medium text-text-primary">hi@skymunky.dev</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-surface-alt border border-border rounded-lg flex items-center justify-center">
                  <Globe className="w-4 h-4 text-text-secondary" />
                </div>
                <div>
                  <div className="text-xs text-text-muted">Локация</div>
                  <div className="text-sm font-medium text-text-primary">Remote-first, Global</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-8">
              {[
                { icon: <Github className="w-4 h-4" />, label: 'GitHub' },
                { icon: <Twitter className="w-4 h-4" />, label: 'Twitter' },
                { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-10 h-10 bg-surface-alt border border-border rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-gray-300 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-surface-alt border border-border rounded-2xl p-8">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-text-muted mb-1.5 block">Имя</label>
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    className="w-full px-4 py-3 bg-white border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-text-muted mb-1.5 block">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-white border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-text-muted mb-1.5 block">Сообщение</label>
                  <textarea
                    rows={4}
                    placeholder="Расскажите о вашем проекте..."
                    className="w-full px-4 py-3 bg-white border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gray-400 transition-colors resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full py-3.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Отправить заявку
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">SM</span>
          </div>
          <span className="text-sm text-text-muted">
            © 2024 SkyMunky. Все права защищены.
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors">Политика конфиденциальности</a>
          <a href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors">Условия использования</a>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ───
export default function App() {
  return (
    <div className="relative min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TeamSection />
      <TechSection />
      <ProcessSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
