import { useEffect, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Code2, Cpu, Globe, Layers, Rocket, Shield,
  Zap, Github, Twitter, Linkedin, Mail,
  ChevronDown, ArrowRight, ArrowUpRight,
  Server, Menu, X,
  ChevronRight, Star, Users, Target, Cloud,
  Trophy, MapPin, Calendar, Medal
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
    { href: '#events', label: 'Достижения' },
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
            <div className="flex items-center gap-2">
              {[
                { icon: <Github className="w-4 h-4" />, label: 'GitHub' },
                { icon: <Twitter className="w-4 h-4" />, label: 'Twitter' },
                { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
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
      {!isMobile && (
        <div className="absolute inset-0 grid-pattern opacity-50" />
      )}

      {!isMobile && (
        <>
          <div className="absolute top-20 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-gray-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-gray-50 to-transparent rounded-full blur-3xl opacity-40" />
        </>
      )}

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        {isMobile ? (
          <div className="py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-alt border border-border rounded-full text-xs text-text-secondary">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                Финалисты «Инженеры Транспорта» 2026
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-text-primary leading-[1.1] mb-4"
            >
              Команда
              <br />
              <span className="gradient-text">SkyMunky</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary text-base leading-relaxed mb-8 max-w-sm"
            >
              Frontend, backend, дизайн и управление проектами. Превращаем идеи в работающие продукты.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-3 mb-12"
            >
              <a href="#team" className="flex-1 px-5 py-3.5 bg-black text-white text-sm font-medium rounded-xl text-center">
                Наша команда
              </a>
              <a href="#events" className="flex-1 px-5 py-3.5 border border-border text-text-primary text-sm font-medium rounded-xl text-center hover:bg-surface-alt transition-colors">
                Достижения
              </a>
            </motion.div>

            {/* Mobile: Compact stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-3"
            >
              {[
                { value: '4', label: 'Участника' },
                { value: '2', label: 'Конкурса' },
              ].map((stat) => (
                <div key={stat.label} className="bg-surface-alt rounded-xl p-4 text-center border border-border-light">
                  <div className="text-xl font-bold text-text-primary">{stat.value}</div>
                  <div className="text-xs text-text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex items-center justify-center gap-6 text-text-muted"
            >
              <span className="text-xs text-text-muted">Стек:</span>
              {[Code2, Server, Cpu, Layers].map((Icon, i) => (
                <Icon key={i} className="w-5 h-5 opacity-40" />
              ))}
            </motion.div>
          </div>
        ) : (
          <div className="py-24 md:py-32">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-alt border border-border rounded-full text-sm text-text-secondary">
                  <Trophy className="w-4 h-4 text-text-muted" />
                  Призёры и финалисты конкурсов 2026
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-6xl lg:text-7xl font-bold tracking-tight text-text-primary leading-[1.05] mb-6"
              >
                Команда
                <br />
                <span className="gradient-text">SkyMunky</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-text-secondary leading-relaxed mb-10 max-w-xl"
              >
                Четыре специалиста — frontend, backend, дизайн и управление.
                Объединяем технологии и креатив для создания цифровых продуктов.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-4 mb-16"
              >
                <motion.a
                  href="#team"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3.5 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  Наша команда
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#events"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3.5 border border-border text-text-primary text-sm font-medium rounded-xl hover:bg-surface-alt transition-colors"
                >
                  Достижения
                </motion.a>
              </motion.div>

              {/* Desktop: Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex items-center gap-12"
              >
                <div className="flex items-center gap-8">
                  {[
                    { value: '4', label: 'Участника' },
                    { value: '2', label: 'Конкурса' },
                    { value: '2026', label: 'Сезон' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
                      <div className="text-xs text-text-muted mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>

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
              Четыре направления — одна цель
            </h2>
            <p className="text-text-secondary leading-relaxed mb-8">
              Мы — команда из четырёх специалистов, закрывающих полный цикл создания цифрового продукта:
              от исследования и дизайна до frontend- и backend-разработки.
            </p>
          </motion.div>

          <div className="space-y-3">
            {[
              { icon: <Code2 className="w-5 h-5" />, title: 'Frontend', desc: 'Интерфейсы на React и React Native' },
              { icon: <Server className="w-5 h-5" />, title: 'Backend', desc: 'Высоконагруженные системы на Rust и Go' },
              { icon: <Layers className="w-5 h-5" />, title: 'Дизайн и Research', desc: 'Исследования, прототипы, 3D-моделирование' },
              { icon: <Target className="w-5 h-5" />, title: 'Управление', desc: 'Agile-процессы и координация команды' },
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
              Четыре направления —<br />одна цель
            </h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              Мы — команда из четырёх специалистов, закрывающих полный цикл создания цифрового продукта:
              от исследования и дизайна до frontend- и backend-разработки.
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
              { icon: <Code2 className="w-5 h-5" />, title: 'Frontend', desc: 'Интерфейсы на React и React Native' },
              { icon: <Server className="w-5 h-5" />, title: 'Backend', desc: 'Высоконагруженные системы на Rust и Go' },
              { icon: <Layers className="w-5 h-5" />, title: 'Дизайн и Research', desc: 'Исследования, прототипы, 3D-моделирование' },
              { icon: <Target className="w-5 h-5" />, title: 'Управление', desc: 'Agile-процессы и координация команды' },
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

  const team = [
    {
      name: 'Кучеренко Артем Станиславович',
      shortName: 'Артём Кучеренко',
      role: 'Frontend Developer',
      bio: 'Создаёт интерфейсы, которыми удобно пользоваться. От веб-приложений до мобильных.',
      stack: ['JavaScript', 'TypeScript', 'React', 'React Native', 'Python', 'C++', 'Swift'],
      initials: 'АК',
    },
    {
      name: 'Медведев Денис Даниилович',
      shortName: 'Денис Медведев',
      role: 'Backend Developer',
      bio: 'Проектирует серверную архитектуру. От микросервисов до высоконагруженных систем.',
      stack: ['Rust', 'Go', 'Python', 'C++', 'Docker'],
      initials: 'ДМ',
    },
    {
      name: 'Парфенова Мария Никитична',
      shortName: 'Мария Парфенова',
      role: 'Design · Research · PM',
      bio: 'Исследует пользователей, проектирует опыт, ведёт проект от идеи до релиза.',
      stack: ['Blender', 'Jira', 'Agile', 'Notion', 'Obsidian'],
      initials: 'МП',
    },
    {
      name: 'Рузаков Максим Андреевич',
      shortName: 'Максим Рузаков',
      role: 'Наставник · Ментор',
      bio: 'Ментор и практик в IT. Помогает специалистам и предпринимателям выстроить стратегию роста, избежать типовых ошибок и выйти на уровень финалистов, призеров и победителей компетенций через разбор реальных задач.',
      stack: ['Импровизация', 'Критическое мышление', 'Менторство'],
      initials: 'РМ',
    },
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
            Наши люди
          </motion.h2>
        </div>

        {/* Mobile: Horizontal scroll carousel */}
        <div className="flex gap-4 overflow-x-auto scroll-snap-x no-scrollbar px-6 pb-4 fade-edges">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="scroll-snap-center shrink-0 w-72 bg-surface-alt border border-border rounded-2xl p-5"
            >
              <div className="w-14 h-14 bg-white border border-border rounded-xl flex items-center justify-center mb-4">
                <span className="text-sm font-bold text-text-primary">{member.initials}</span>
              </div>
              <h3 className="font-semibold text-text-primary text-sm">{member.shortName}</h3>
              <p className="text-xs text-text-muted mt-0.5 mb-3">{member.role}</p>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">{member.bio}</p>
              <div className="flex flex-wrap gap-1.5">
                {member.stack.map((s) => (
                  <span key={s} className="px-2 py-0.5 bg-white border border-border-light rounded text-[10px] text-text-secondary font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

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
            Наши люди
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 bg-surface-alt border border-border rounded-2xl card-subtle"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-white border border-border rounded-xl flex items-center justify-center shrink-0 group-hover:border-gray-300 transition-colors">
                  <span className="text-sm font-bold text-text-primary">{member.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-text-primary text-sm leading-tight">{member.name}</h3>
                  <p className="text-xs text-text-muted mt-1">{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">{member.bio}</p>
              <div className="flex flex-wrap gap-1.5">
                {member.stack.map((s) => (
                  <span key={s} className="px-2.5 py-1 bg-white border border-border-light rounded-md text-xs text-text-secondary font-medium">
                    {s}
                  </span>
                ))}
              </div>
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
      items: ['JavaScript', 'TypeScript', 'React', 'React Native'],
    },
    {
      title: 'Backend',
      items: ['Rust', 'Go', 'Python', 'C++'],
    },
    {
      title: 'Дизайн и управление',
      items: ['Blender', 'Jira', 'Notion', 'Obsidian'],
    },
    {
      title: 'Развертывание',
      items: ['Docker', 'Kubernetes', 'Terraform']
    },
    {
      title: 'Методологии',
      items: ['Agile', 'Scrum', 'Research', '3D-моделирование'],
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
          <p className="text-sm text-text-secondary">Инструменты, с которыми мы работаем</p>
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
            Инструменты и технологии, которые мы используем для создания продуктов.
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
                  <div key={item} className="flex items-center gap-2 text-sm text-text-primary">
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

// ─── Events Section ───
function EventsSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const events = [
    {
      title: '«Технострелка»',
      year: '2026',
      city: 'Нижний Новгород',
      result: '2 место',
      resultIcon: <Medal className="w-4 h-4" />,
      description: 'Техническое соревнование, где команды решают инженерные задачи на скорость и точность.',
      highlight: true,
    },
    {
      title: '«Инженеры Транспорта»',
      year: '2026',
      city: 'Москва',
      result: 'Финалисты',
      resultIcon: <Trophy className="w-4 h-4" />,
      description: 'Всероссийский конкурс инженерных команд в сфере транспортных технологий и инфраструктуры.',
      highlight: false,
    },
  ];

  if (isMobile) {
    return (
      <section id="events" className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3 block">Достижения</span>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary">Мероприятия и конкурсы</h2>
        </motion.div>

        <div className="space-y-3">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-xl p-5 border ${event.highlight ? 'bg-black text-white border-black' : 'bg-surface-alt border-border'}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className={`font-semibold ${event.highlight ? 'text-white' : 'text-text-primary'}`}>{event.title}</h3>
                  <div className={`flex items-center gap-3 mt-1 text-xs ${event.highlight ? 'text-gray-400' : 'text-text-muted'}`}>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{event.year}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{event.city}</span>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${event.highlight ? 'bg-white/10 text-white' : 'bg-white border border-border text-text-primary'}`}>
                  {event.resultIcon}
                  {event.result}
                </div>
              </div>
              <p className={`text-sm leading-relaxed ${event.highlight ? 'text-gray-300' : 'text-text-secondary'}`}>
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="events" className="py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 block">Достижения</span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-4">
            Мероприятия и конкурсы
          </h2>
          <p className="text-text-secondary text-lg max-w-xl">
            Результаты нашего участия в технических соревнованиях и инженерных конкурсах.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`group p-8 rounded-2xl border transition-all duration-300 ${
                event.highlight
                  ? 'bg-black text-white border-black hover:bg-gray-900'
                  : 'bg-surface-alt border-border card-subtle'
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className={`text-xl font-semibold ${event.highlight ? 'text-white' : 'text-text-primary'}`}>
                    {event.title}
                  </h3>
                  <div className={`flex items-center gap-4 mt-2 text-sm ${event.highlight ? 'text-gray-400' : 'text-text-muted'}`}>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {event.year}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {event.city}
                    </span>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${
                  event.highlight ? 'bg-white/10 text-white' : 'bg-white border border-border text-text-primary'
                }`}>
                  {event.resultIcon}
                  {event.result}
                </div>
              </div>
              <p className={`text-sm leading-relaxed ${event.highlight ? 'text-gray-300' : 'text-text-secondary'}`}>
                {event.description}
              </p>
            </motion.div>
          ))}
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
            © 2026 SkyMunky
          </span>
        </div>
        <div className="flex items-center gap-4">
          {[
            { icon: <Github className="w-4 h-4" />, label: 'GitHub' },
            { icon: <Twitter className="w-4 h-4" />, label: 'Twitter' },
            { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
          ].map((social) => (
            <a
              key={social.label}
              href="#"
              className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
            >
              {social.icon}
            </a>
          ))}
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
      <EventsSection />
      <Footer />
    </div>
  );
}
