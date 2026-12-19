// Shared by the visible portfolio, prerendering, and Markdown export.
export const SITE_URL = 'https://beratdogan.me'
export const LANGUAGE_PATHS = { en: '/', tr: '/tr/' } as const
export const MARKDOWN_PATHS = { en: '/en.md', tr: '/tr.md' } as const
export const FEATURED_REPO = 'https://github.com/BeratDgan/cloud-native-order-platform'

export const PROJECTS = [
  {
    index: '01',
    name: 'BookFluent',
    tags: ['iPhone', 'iPad', 'Mac'],
    links: [
      ['bookfluent.app', 'https://bookfluent.app/'],
      ['App Store', 'https://apps.apple.com/us/app/bookfluent-read-translate/id6826640399'],
    ],
  },
  {
    index: '02',
    name: 'Trackruit',
    tags: ['Next.js', 'Supabase', 'Docker', 'AWS ECS Fargate', 'GitHub Actions'],
    links: [['GitHub', 'https://github.com/BeratDgan/Trackruit']],
  },
  {
    index: '03',
    name: 'PrePath',
    tags: ['Python', 'Qdrant', 'RAG', 'LoRA / QLoRA'],
    links: [
      ['GitHub', 'https://github.com/Ainterview-4/Big-Leap'],
      ['Hugging Face', 'https://huggingface.co/beratdgan/Qwen3-14B-Interview-Coach'],
    ],
  },
  {
    index: '04',
    name: 'Lyricly.tech',
    tags: ['Node.js', 'Spotify API', 'OAuth 2.0'],
    links: [['GitHub', 'https://github.com/BeratDgan/lyric-thing']],
  },
  {
    index: '05',
    name: 'Live Streaming Platform',
    tags: ['Node.js', 'Socket.io', 'WebSockets'],
    links: [['GitHub', 'https://github.com/BeratDgan/streamhub']],
  },
] as const

export const GROUP_ITEMS = [
  ['AWS — EKS, ECS Fargate, ECR, IAM', 'S3, Secrets Manager, ALB, ACM', 'Azure — AKS, ACR, Key Vault', 'Terraform, Terragrunt', 'Linux, Cloudflare'],
  ['Docker, Kubernetes, Helm', 'Git, GitHub Actions, Jenkins', 'Argo CD, Argo Rollouts', 'Istio'],
  ['Prometheus, Grafana', 'Loki, Alertmanager', 'CloudWatch, SNS, EventBridge', 'Trivy, Kyverno, Keycloak', 'External Secrets Operator, Velero'],
  ['Node.js, JavaScript, TypeScript', 'Python, C# / .NET Core', 'Next.js, REST API', 'PostgreSQL, MongoDB', 'Kafka, Redis, Qdrant'],
] as const

// Professional certifications, verified through Credly.
export const CREDENTIALS = [
  {
    name: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    issuer: 'Amazon Web Services',
    issued: '2026-12',
    expires: '2029-12',
    url: 'https://www.credly.com/badges/22d99955-0a94-4a84-8985-89c85d471858',
  },
] as const

export const CERTIFICATES = [
  ['Kubernetes Temelleri', 'Udemy · 08/2026'],
  ['Getting Started with Serverless', 'AWS Educate'],
  ['Docker', 'DataCamp'],
  ['Kubernetes', 'DataCamp'],
  ['Linux 301', 'Turkcell Academy'],
  ['.NET Core', 'Patika.dev'],
  ['Get Started with Redis', 'Redis University'],
  ['Prompting Essentials', 'Google'],
] as const

export const LINKS = [
  ['GitHub', 'https://github.com/BeratDgan'],
  ['LinkedIn', 'https://www.linkedin.com/in/beratdgan/'],
] as const
