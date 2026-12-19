import { createContext, useContext } from 'react'

export type Lang = 'en' | 'tr'

const en = {
  nav: {
    about: 'About',
    experience: 'Experience',
    stack: 'Tools',
    projects: 'Projects',
    path: 'Education',
    contact: 'Contact',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    roleA: 'Cloud',
    roleB: 'DevOps',
    roleC: 'Platform Engineering',
    blurb:
      "I'm a DevOps intern at Soliner, an AWS Certified Cloud Practitioner, and a final-year software engineering student at Fırat University. My work focuses on Kubernetes, CI/CD, and cloud deployments on AWS and Azure.",
    viewProjects: 'View projects',
    getInTouch: 'Get in touch',
    currentRole: 'DevOps intern @ Soliner',
    localTime: 'Local time in Türkiye',
  },
  about: {
    meta: 'A little context',
    titleA: 'From backend',
    titleB: 'to cloud infrastructure',
    p1: [
      "I'm studying software engineering at Fırat University, with graduation expected in 2027. In 2025, I spent an Erasmus+ semester at the University of Maribor in Slovenia. My earlier projects involved ",
      'RAG systems, vector databases, and OAuth 2.0',
      ', from a technical interview simulator to a Spotify-based web app.',
    ],
    p2: [
      "These days, I'm working on ",
      'Kubernetes, delivery pipelines, and cloud infrastructure',
      '. At Soliner, I built a Kubernetes platform on Azure AKS for my internship project, then moved it to AWS EKS with Terraform and Argo CD. For Trackruit, I deployed a Next.js application on AWS ECS Fargate and automated its releases with GitHub Actions.',
    ],
    portrait: 'Berat Doğan',
    portraitHint: 'hover the photo — reveals color',
    facts: [
      ['Location', 'Malatya, Türkiye'],
      ['University', 'Fırat University — Software Engineering, expected 2027'],
      ['Certification', 'AWS Certified Cloud Practitioner (CLF-C02)'],
      ['Exchange', 'University of Maribor — Erasmus+, 2025'],
      ['Languages', 'Turkish (native) · English (B2)'],
    ],
  },
  experience: {
    meta: 'Currently',
    company: 'Soliner',
    role: 'DevOps Engineer Intern',
    period: 'Jul 2026 — Present',
    summary:
      'Working on container deployments and Kubernetes configurations, alongside an internship project that started on AKS and moved to EKS.',
    bullets: [
      'Worked on containerization and Kubernetes deployment configurations in a BSS environment.',
      'Built reusable Helm charts with health probes and environment-specific values; tested Istio routing with an 80/20 traffic split in a lab application.',
      'Set up metrics, logging, and email alerts with Prometheus, Grafana, Loki, and Alertmanager; investigated deployment, networking, and secrets configuration issues on AKS and EKS.',
    ],
    exposureLabel: 'Team workflows',
    exposure: 'Gained exposure to Jenkins, Argo CD, Bitbucket, Harbor, and AWS EKS/ECR through the team’s workflows.',
  },
  stack: {
    meta: 'Tools I work with',
    title: 'What I build with',
    groups: ['Cloud & infrastructure', 'Containers & delivery', 'Operations & security', 'Development & data'],
  },
  projects: {
    meta: '6 projects',
    title: 'Selected projects',
    scrollPrev: 'Previous project',
    scrollNext: 'Next project',
    more: 'Other projects',
    featured: {
      name: 'Cloud Native Order Platform',
      context: 'Soliner internship project · 2026',
      description: 'An order platform I first built on Azure AKS with Terraform, Helm, GitHub Actions (OIDC), Argo CD, Key Vault, and Velero during my internship, then migrated to AWS EKS 1.35.',
      details: [
        {
          title: 'Infrastructure on AWS',
          body: 'Provisioned the VPC, ECR, and EKS with Terraform and Terragrunt on S3 remote state. Used EBS CSI with encrypted gp3 volumes and EKS Pod Identity instead of long-lived access keys.',
        },
        {
          title: 'From commit to deployment',
          body: 'Moved all cluster components to an Argo CD app-of-apps with 20 applications. Jenkins runs 21 tests, scans images with Trivy, pushes them to ECR, and commits the new image tag to Git for Argo CD.',
        },
        {
          title: 'Traffic & canary releases',
          body: 'Configured Istio with STRICT mTLS and an 80/20 version split, checked with 26,379 requests and 0 errors. Added Argo Rollouts canary releases that stop when the canary’s 5xx rate goes over 5%.',
        },
        {
          title: 'Security & messaging',
          body: 'Added Keycloak login (OIDC with PKCE), NetworkPolicy, Kyverno, AWS Secrets Manager with External Secrets Operator, Kafka (KRaft) with a transactional outbox, HPA, and VPA recommendations.',
        },
        {
          title: 'Backups & cost',
          body: 'Backed up PostgreSQL to S3 with pg_dump and restored it to a separate database in 19 seconds. Kept the lab on free-tier instances and scaled worker nodes to zero when idle.',
        },
      ],
    },
    items: [
      {
        role: 'Personal project',
        description:
          'I built BookFluent for people learning a language through books. Tap a word to see what it means without leaving the page. With Premium, you can save the word with its original sentence and review it later with flashcards.',
      },
      {
        role: 'End-to-end build',
        description:
          'A job application tracker built with Next.js and Supabase. I containerized the app and deployed it to AWS ECS Fargate through ECR, with ALB, ACM HTTPS, and Cloudflare DNS. GitHub Actions handles builds and deployments; IAM, Secrets Manager, CloudWatch, and SNS/EventBridge support access, secrets, and monitoring.',
      },
      {
        role: 'Technical team lead / Scrum Master',
        description:
          'An academic technical interview simulator built by a team of four in 2024–2025. I led the team and planned sprints, built a Dockerized RAG backend with Qdrant, indexed 40,000+ records, and fine-tuned open-source models with LoRA/QLoRA.',
      },
      {
        role: 'Backend & auth',
        description:
          'A web app using the Spotify API. I implemented the backend and OAuth 2.0 authorization flow, including token exchange, refresh, and session handling.',
      },
      {
        role: 'Realtime backend',
        description:
          'A real-time broadcast backend built with Node.js and Socket.io. I worked on connection lifecycle, live rooms, viewers, and event delivery over persistent connections.',
      },
    ],
  },
  path: {
    meta: 'Education & certifications',
    title: 'The route so far',
    education: 'Education',
    certifications: 'Certifications',
    credentialValid: 'Valid',
    credentialVerify: 'Verify on Credly',
    certificates: 'Courses & training',
    entries: [
      {
        period: '2023 - 2027 (expected)',
        place: 'Fırat University',
        detail: 'B.Sc. Software Engineering — Elazığ, Türkiye',
      },
      {
        period: 'Feb — Jul 2025',
        place: 'University of Maribor',
        detail: 'Erasmus+ exchange semester — Maribor, Slovenia',
      },
    ],
  },
  contact: {
    titleA: 'Get in',
    titleB: 'touch',
    cvTitle: 'Download CV',
    cvMeta: 'PDF · English · 1 page',
    builtWith: 'React + Vite — deployed on Cloudflare Pages',
    backToTop: 'Back to top ↑',
  },
}

export type Dict = typeof en

const tr: Dict = {
  nav: {
    about: 'Hakkımda',
    experience: 'Deneyim',
    stack: 'Araçlar',
    projects: 'Projeler',
    path: 'Eğitim',
    contact: 'İletişim',
    menu: 'Menü',
    openMenu: 'Menüyü aç',
    closeMenu: 'Menüyü kapat',
  },
  hero: {
    roleA: 'Cloud',
    roleB: 'DevOps',
    roleC: 'Platform Mühendisliği',
    blurb:
      "Soliner'de DevOps stajyeriyim ve AWS Certified Cloud Practitioner sertifikam var. Kubernetes, CI/CD ve AWS / Azure altyapılarıyla çalışıyorum; Fırat Üniversitesi'nde yazılım mühendisliği son sınıf öğrencisiyim.",
    viewProjects: 'Projelere git',
    getInTouch: 'İletişime geç',
    currentRole: 'Soliner’de DevOps stajyeri',
    localTime: "Türkiye'de yerel saat",
  },
  about: {
    meta: 'Biraz hakkımda',
    titleA: 'Backend’den',
    titleB: 'bulut altyapısına',
    p1: [
      "Fırat Üniversitesi'nde yazılım mühendisliği okuyorum; 2027'de mezun olmayı planlıyorum. 2025'te Erasmus+ ile bir dönem Slovenya'daki Maribor Üniversitesi'nde okudum. Önceki projelerimde ",
      'RAG sistemleri, vektör veritabanları ve OAuth 2.0',
      ' ile çalıştım; teknik mülakat simülatörü ve Spotify tabanlı bir web uygulaması geliştirdim.',
    ],
    p2: [
      'Şu sıralar ağırlıklı olarak ',
      'Kubernetes, CI/CD ve bulut altyapısıyla',
      " çalışıyorum. Soliner'deki staj projemde Azure AKS üzerinde bir Kubernetes platformu kurdum, ardından Terraform ve Argo CD ile AWS EKS'e taşıdım. Trackruit'te ise Next.js uygulamasını AWS ECS Fargate'e dağıtıp yayın sürecini GitHub Actions ile otomatikleştirdim.",
    ],
    portrait: 'Berat Doğan',
    portraitHint: 'fotoğrafın üzerine gel — renklenir',
    facts: [
      ['Konum', 'Malatya, Türkiye'],
      ['Üniversite', 'Fırat Üniversitesi — Yazılım Mühendisliği, beklenen 2027'],
      ['Sertifika', 'AWS Certified Cloud Practitioner (CLF-C02)'],
      ['Değişim', 'Maribor Üniversitesi — Erasmus+, 2025'],
      ['Diller', 'Türkçe (ana dil) · İngilizce (B2)'],
    ],
  },
  experience: {
    meta: 'Şu an',
    company: 'Soliner',
    role: 'DevOps Mühendisi Stajyeri',
    period: 'Tem 2026 — Devam ediyor',
    summary:
      "Konteyner ve Kubernetes yapılandırmaları üzerinde çalışıyorum; AKS'te başlayıp EKS'e taşıdığım bir staj projesi geliştiriyorum.",
    bullets: [
      'BSS ortamında uygulamaların konteynerleştirilmesi ve Kubernetes dağıtım yapılandırmaları üzerinde çalıştım.',
      'Sağlık kontrolleri ve ortama özel değerlerle tekrar kullanılabilir Helm chart’ları hazırladım; laboratuvar uygulamasında Istio ile 80/20 trafik dağılımını denedim.',
      'Prometheus, Grafana, Loki ve Alertmanager ile metrik, log ve e-posta alarm altyapısı kurdum; AKS ve EKS üzerindeki dağıtım, ağ ve secret yapılandırma sorunlarını inceledim.',
    ],
    exposureLabel: 'Ekipte tanıdığım iş akışları',
    exposure: 'Ekibin Jenkins, Argo CD, Bitbucket, Harbor ve AWS EKS/ECR iş akışlarını tanıma fırsatı buldum.',
  },
  stack: {
    meta: 'Kullandığım araçlar',
    title: 'Çalıştığım teknolojiler',
    groups: ['Bulut ve altyapı', 'Konteynerler ve dağıtım', 'Operasyon ve güvenlik', 'Geliştirme ve veri'],
  },
  projects: {
    meta: '6 proje',
    title: 'Projelerden seçmeler',
    scrollPrev: 'Önceki proje',
    scrollNext: 'Sonraki proje',
    more: 'Diğer projeler',
    featured: {
      name: 'Cloud Native Order Platform',
      context: 'Soliner staj projesi · 2026',
      description: 'Stajım sırasında önce Azure AKS üzerinde Terraform, Helm, GitHub Actions (OIDC), Argo CD, Key Vault ve Velero ile kurduğum, ardından AWS EKS 1.35’e taşıdığım sipariş platformu.',
      details: [
        {
          title: 'AWS altyapısı',
          body: 'VPC, ECR ve EKS kaynaklarını S3 remote state kullanarak Terraform ve Terragrunt ile oluşturdum. Şifreli gp3 diskler için EBS CSI, uzun ömürlü erişim anahtarı yerine EKS Pod Identity kullandım.',
        },
        {
          title: 'Commit’ten dağıtıma',
          body: 'Kümedeki tüm bileşenleri 20 uygulamalı bir Argo CD app-of-apps yapısına taşıdım. Jenkins 21 testi çalıştırıyor, image’ları Trivy ile tarayıp ECR’ye gönderiyor ve yeni etiketi Argo CD için Git’e yazıyor.',
        },
        {
          title: 'Trafik ve canary dağıtımı',
          body: 'Istio’da STRICT mTLS ve 80/20 sürüm dağılımı yapılandırdım; 26.379 istekle ve 0 hatayla doğruladım. Canary’nin 5xx oranı %5’i geçince sürümü durduran Argo Rollouts canary dağıtımı ekledim.',
        },
        {
          title: 'Güvenlik ve mesajlaşma',
          body: 'Keycloak ile giriş (OIDC, PKCE), NetworkPolicy, Kyverno, External Secrets Operator ile AWS Secrets Manager, transactional outbox ile Kafka (KRaft), HPA ve VPA önerilerini ekledim.',
        },
        {
          title: 'Yedekleme ve maliyet',
          body: 'PostgreSQL’i pg_dump ile S3’e yedekledim ve ayrı bir veritabanına 19 saniyede geri yükledim. Ortamı free tier sunucularda tuttum, kullanılmadığında worker node sayısını sıfıra indirdim.',
        },
      ],
    },
    items: [
      {
        role: 'Kişisel proje',
        description:
          'BookFluent’i kitap okuyarak dil öğrenenler için geliştirdim. Okurken bilmediğin bir kelimeye dokunup sayfadan ayrılmadan anlamına bakabiliyorsun. Premium’da kelimeyi geçtiği cümleyle kaydedip daha sonra kelime kartlarıyla tekrar edebiliyorsun.',
      },
      {
        role: 'Uçtan uca',
        description:
          'Next.js ve Supabase ile geliştirdiğim iş başvurusu takip uygulaması. Docker ile paketleyip ECR üzerinden AWS ECS Fargate’e dağıttım; ALB, ACM HTTPS ve Cloudflare DNS’i yapılandırdım. GitHub Actions ile build ve dağıtımı otomatikleştirdim; IAM, Secrets Manager, CloudWatch ve SNS/EventBridge ile erişim, secret ve izleme ayarlarını yaptım.',
      },
      {
        role: 'Teknik ekip lideri / Scrum Master',
        description:
          '2024–2025 döneminde dört kişilik ekiple geliştirdiğimiz akademik teknik mülakat simülatörü. Ekibe liderlik edip sprintleri planladım; Docker üzerinde çalışan RAG backend’ini geliştirdim, Qdrant’ta 40.000+ kayıt indeksledim ve açık kaynak modelleri LoRA/QLoRA ile uyarladım.',
      },
      {
        role: 'Backend & auth',
        description:
          'Spotify API kullanan bir web uygulaması. Backend’i ve OAuth 2.0 yetkilendirme akışını geliştirdim; token değişimi, yenileme ve oturum yönetimini uyguladım.',
      },
      {
        role: 'Gerçek zamanlı backend',
        description:
          'Node.js ve Socket.io ile geliştirdiğim gerçek zamanlı yayın backend’i. Kalıcı bağlantılar üzerinden bağlantı yaşam döngüsü, canlı odalar, izleyiciler ve olay iletimi üzerinde çalıştım.',
      },
    ],
  },
  path: {
    meta: 'Eğitim ve sertifikalar',
    title: 'Bugüne kadarki rota',
    education: 'Eğitim',
    certifications: 'Sertifikalar',
    credentialValid: 'Geçerlilik',
    credentialVerify: "Credly'de doğrula",
    certificates: 'Kurslar ve eğitimler',
    entries: [
      {
        period: '2023 - 2027 (beklenen)',
        place: 'Fırat Üniversitesi',
        detail: 'Yazılım Mühendisliği Lisansı — Elazığ, Türkiye',
      },
      {
        period: 'Şub — Tem 2025',
        place: 'Maribor Üniversitesi',
        detail: 'Erasmus+ değişim dönemi — Maribor, Slovenya',
      },
    ],
  },
  contact: {
    titleA: 'İletişimde',
    titleB: 'kalalım',
    cvTitle: "CV'yi indir",
    cvMeta: 'PDF · Türkçe · 1 sayfa',
    builtWith: "React + Vite — Cloudflare Pages'te yayında",
    backToTop: 'Başa dön ↑',
  },
}

export const dictionaries: Record<Lang, Dict> = { en, tr }

interface I18nValue {
  lang: Lang
  t: Dict
}

export const I18nContext = createContext<I18nValue | null>(null)

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside LangProvider')
  return ctx
}
