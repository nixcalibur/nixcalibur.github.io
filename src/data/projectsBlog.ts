import type { Lang } from './i18n';

export interface LocalizedProjectCopy {
  description: string;
  points: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  image: string;
  alt: string;
  pingMs: number;
  statusBadge: Record<Lang, string>;
  tags: string[];
  repoUrl: string;
  copy: Record<Lang, LocalizedProjectCopy>;
}

export const projectsData: ProjectEntry[] = [
  {
    id: 'nuttinale',
    title: 'Nuttinale — LoL Pro Intelligence (WIP)',
    image: '/images/lol-analytics.png',
    alt: 'Nuttinale LoL Pro Intelligence Live Draft Assistant and Analytics Platform',
    pingMs: 12,
    statusBadge: {
      en: 'WIP / ML & Analytics',
      ko: 'WIP / ML & 분석',
      ja: 'WIP / ML・分析',
    },
    tags: ['WIP', 'Python', 'FastAPI', 'React', 'TypeScript', 'Machine Learning', 'Gradient Boosting', 'OraclesElixir', 'Data Dragon', 'Vite'],
    repoUrl: 'https://github.com/nixcalibur/nuttinale',
    copy: {
      en: {
        description:
          'Competitive League of Legends Pro Play intelligence platform and live draft assistant with ML win probability, Fearless series tracking, and pro team scouting.',
        points: [
          'Problem: Solo-queue statistics and raw match spreadsheets fail to explain professional competitive drafting realities, synergy pairings, and Fearless series rules.',
          'Objective: Build an end-to-end analytics platform transforming 199,000+ pro games into real-time draft recommendations, ML win probabilities, and team scouting insights.',
          'Implementation: Engineered a FastAPI backend with bipartite draft role matching, calibrated gradient boosting win probability, dynamic Fearless series tracking, Leaguepedia Cargo API bracket enrichment, and an ultra-dense React/TypeScript UI.',
          'Outcome: Delivered a sub-second draft simulator with 20-action snake pick/bans, drag-and-drop role flex assignment, multi-game series lockouts, and comprehensive team/player scouting profiles.',
        ],
      },
      ko: {
        description:
          'ML 승률 예측, 피어리스(Fearless) 다전제 밴픽 잠금, 팀 및 선수 전력 분석을 제공하는 리그 오브 레전드 프로 경기 인텔리전스 플랫폼입니다.',
        points: [
          '문제: 단순 전적 통계나 솔로 랭크 티어 리스트는 프로 대회의 밴픽 전략, 챔피언 시너지, 피어리스 룰의 실제 역학을 반영하지 못합니다.',
          '목표: 199,000건 이상의 프로 경기 데이터를 실시간 밴픽 추천, ML 승률 예측, 팀별 전력 분석 지표로 전환하는 엔드투엔드 플랫폼을 구축합니다.',
          '구현: 이분 매칭 기반 챔피언 역할 자동 정렬, 그래디언트 부스팅 실시간 승률 계산, 피어리스 다전제 잠금, Leaguepedia 브래킷 연동, 고밀도 React/TypeScript 인터페이스를 구현했습니다.',
          '결과: 20단계 스네이크 밴픽 시뮬레이션, 드래그 앤 드롭 플렉스 픽 테스트, 다전제 누적 밴픽 추적 및 팀별 시그니처 챔피언 분석 콘솔을 완성했습니다.',
        ],
      },
      ja: {
        description:
          'ML勝率予測、フィアレス（Fearless）シリーズ追跡、チームスカウティングを備えたLeague of Legendsプロ競技分析・ドラフト支援プラットフォームです。',
        points: [
          '課題: 単純な勝敗統計やソロキューのティア表では、プロ競技におけるドラフト戦略、チャンピオンシナジー、連戦ルールの現実を捉えきれません。',
          '目標: 199,000件超のプロ試合データをリアルタイム推薦、ML勝率推計、チーム分析インサイトへ変換するフルスタック基盤を構築。',
          '実装: 二部マッチングによるロール自動配分、勾配ブースティング勝率エンジン、フィアレス連戦ロック、Leaguepedia大会ブラケット連携、高密度React/TypeScript UIを実装。',
          '成果: 20手順のスネークバンピックシミュレーション、ドラッグ＆ドロップによるフレックス検証、連戦累計制限およびチーム分析コンソールを実現しました。',
        ],
      },
    },
  },
  {
    id: 'adams',
    title: 'ADAMS',
    image: '/images/adams.png',
    alt: 'ADAMS driver alertness monitoring system preview',
    pingMs: 14,
    statusBadge: {
      en: 'FYP / Vision',
      ko: '졸업작품 / 비전',
      ja: '卒業研究 / Vision',
    },
    tags: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'React', 'Raspberry Pi', 'GPIO', 'Flutter'],
    repoUrl: 'https://github.com/nixcalibur/ADAMS',
    copy: {
      en: {
        description:
          'Advanced Driver Alertness Monitoring System (ADAMS) — Real-time driver safety system focused on fatigue, distraction, and grip-risk detection.',
        points: [
          'Problem: Manual monitoring cannot reliably catch early fatigue and distraction events while driving.',
          'Objective: Build a low-latency safety prototype that detects risk events and alerts the driver immediately.',
          'Implementation: Combined computer vision checks with force-sensor steering input, connected alerts to buzzer and vibration hardware, plus event logging in Flutter.',
          'Outcome: Delivered a working prototype with fast response flow and structured incident records for review.',
        ],
      },
      ko: {
        description:
          '고급 운전자 주의력 모니터링 시스템(ADAMS) — 피로, 주의 산만, 핸들 파지 위험을 실시간 감지하는 운전자 안전 시스템입니다.',
        points: [
          '문제: 수동 모니터링만으로는 주행 중 초기 피로와 주의 산만 징후를 안정적으로 포착하기 어렵습니다.',
          '목표: 위험 이벤트를 감지하고 운전자에게 즉시 경고를 보내는 저지연 안전 프로토타입을 구축합니다.',
          '구현: 컴퓨터 비전과 압력 센서 핸들 입력을 결합하고 버저·진동 하드웨어 경고 및 Flutter 이벤트 로깅을 연동했습니다.',
          '결과: 빠른 응답 흐름과 체계적인 사고 기록 검토가 가능한 실동작 프로토타입을 완성했습니다.',
        ],
      },
      ja: {
        description:
          '高度ドライバー覚醒度監視システム (ADAMS) — 疲労・わき見・グリップリスクをリアルタイム検知する安全支援システムです。',
        points: [
          '課題: 手動監視では運転中の初期疲労や注意散漫を確実に検知することが困難でした。',
          '目標: リスクイベントを検知して即座にドライバーへ警告する低遅延の安全プロトタイプを構築。',
          '実装: コンピュータビジョンと圧力センサー入力を統合し、ブザー・振動警告およびFlutterでのイベント記録を連携。',
          '成果: 高速な応答フローと事後確認用の構造化インシデント記録を備えた動作プロトタイプを完成させました。',
        ],
      },
    },
  },
  {
    id: 'orion',
    title: 'ORION Risk Assessment System',
    image: '/images/orion.png',
    alt: 'ORION Risk Assessment System preview',
    pingMs: 18,
    statusBadge: {
      en: 'Serverless / LLM',
      ko: '서버리스 / LLM',
      ja: 'サーバーレス / LLM',
    },
    tags: ['Python', 'OpenAI API', 'Pydantic', 'Docker', 'AWS Lambda', 'REST API'],
    repoUrl: 'https://github.com/nixcalibur/orion',
    copy: {
      en: {
        description:
          'Automated risk assessment pipeline extracting structured insights from unstructured documents using LLMs, deterministic scoring, and audit logs.',
        points: [
          'Problem: Unstructured reports require slow manual triage with inconsistent scoring criteria.',
          'Objective: Build a reliable, production-ready pipeline to extract structured insights and generate consistent risk assessments.',
          'Implementation: Designed a serverless pipeline (JSON, PDF, DOCX, XLSX) with LLM risk signal extraction, an 8-dimension deterministic scoring engine, Pydantic validation, SHA-256 audit logging, and idempotent retries on AWS Lambda.',
          'Outcome: Achieved ~80% classification accuracy on a 20-case evaluation dataset with fault-tolerant, reviewer-ready outputs.',
        ],
      },
      ko: {
        description:
          '비정형 문서에서 LLM과 결정론적 스코어링, 감사 로그를 통해 구조화된 인사이트를 추출하는 자동화 리스크 평가 시스템입니다.',
        points: [
          '문제: 비정형 문서는 수작업 분류 시 시간이 오래 걸리고 평가 기준이 일관되지 않습니다.',
          '목표: 일관된 리스크 평가를 생성하는 프로덕션 수준의 신뢰성 있는 추출 파이프라인을 구축합니다.',
          '구현: JSON, PDF, DOCX, XLSX를 처리하는 AWS Lambda 서버리스 파이프라인에 LLM 신호 추출, 8차원 결정론적 채점 엔진, Pydantic 검증, SHA-256 감사 로그, 멱등 재시도를 구현했습니다.',
          '결과: 20개 평가 데이터셋 기준 약 80%의 분류 정확도와 장애 복원력을 갖춘 리뷰어용 출력을 달성했습니다.',
        ],
      },
      ja: {
        description:
          'LLM・決定論的スコアリング・監査ログを用いて非構造化文書からリスク評価を自動抽出するサーバーレスパイプラインです。',
        points: [
          '課題: 非構造化レポートの手動トリアージは時間がかかり、評価基準にばらつきが生じます。',
          '目標: 構造化された知見を抽出し、一貫したリスク評価を出力する高信頼パイプラインを構築。',
          '実装: JSON/PDF/DOCX/XLSX対応のAWS Lambdaサーバーレス構成に、LLMリスク信号抽出、8次元決定論的スコアエンジン、Pydantic検証、SHA-256監査ログ、冪等リトライを実装。',
          '成果: 20件の評価データセットで約80%の分類精度と耐障害性を備えたレビュー向け出力を実現。',
        ],
      },
    },
  },
  {
    id: 'pos',
    title: 'POS System',
    image: '/images/pos.jpg',
    alt: 'POS System application preview',
    pingMs: 24,
    statusBadge: {
      en: 'Desktop / SQLite',
      ko: '데스크톱 / SQLite',
      ja: 'デスクトップ / SQLite',
    },
    tags: ['Python', 'SQLite', 'Desktop UI', 'Receipt Gen'],
    repoUrl: 'https://github.com/nixcalibur/pos_system',
    copy: {
      en: {
        description:
          'Point-of-sale desktop workflow for managing retail checkout, inventory tracking, and receipt image generation in one lightweight app.',
        points: [
          'Problem: Manual retail operations increased human calculation errors and slowed down checkout.',
          'Objective: Build a simple POS tool to manage inventory, sales, and receipt tracking with local storage.',
          'Implementation: Developed Python transaction flows with SQLite-backed product/sales tables and automated receipt image generation.',
          'Outcome: Produced a dependable local POS workflow improving consistency across sales and inventory records.',
        ],
      },
      ko: {
        description:
          '결제, 재고 관리, 영수증 이미지 생성을 하나의 가벼운 데스크톱 앱으로 통합한 리테일 POS 워크플로우입니다.',
        points: [
          '문제: 수작업 매장 운영은 계산 실수를 늘리고 결제 속도를 저하시킵니다.',
          '목표: 로컬 저장소를 기반으로 재고, 매출, 영수증을 통합 관리하는 간단한 POS 도구를 제작합니다.',
          '구현: SQLite 상품·매출 테이블과 연동된 Python 트랜잭션 흐름 및 자동 영수증 이미지 생성 기능을 개발했습니다.',
          '결과: 매출과 재고 기록의 일관성을 높이는 안정적인 로컬 POS 워크플로우를 완성했습니다.',
        ],
      },
      ja: {
        description:
          '会計処理・在庫管理・レシート画像生成を1つの軽量アプリにまとめた小売向けPOSデスクトップシステムです。',
        points: [
          '課題: 手動での小売業務は計算ミスを増やし、レジ処理の遅延につながっていました。',
          '目標: ローカル保存で在庫・売上・レシート履歴を一元管理できるシンプルなPOSツールを構築。',
          '実装: SQLiteの商品・売上テーブルと連携するPythonトランザクション処理およびレシート画像自動生成を実装。',
          '成果: 売上と在庫データの一貫性を向上させる信頼性の高いローカルPOSワークフローを実現しました。',
        ],
      },
    },
  },
  {
    id: 'casinopp',
    title: 'CASINOPlusPlus',
    image: '/images/casinopp.png',
    alt: 'CASINOPlusPlus C++ game preview',
    pingMs: 29,
    statusBadge: {
      en: 'C++ / Game Logic',
      ko: 'C++ / 게임 로직',
      ja: 'C++ / ゲームロジック',
    },
    tags: ['C++', 'Game Loop', 'Probability', 'File I/O'],
    repoUrl: 'https://github.com/nixcalibur/casinopp',
    copy: {
      en: {
        description:
          'C++ casino-style simulator built to practice probability-driven game loops, bankroll state, and file-based session persistence.',
        points: [
          'Problem: Needed a hands-on project to strengthen C++ fundamentals through practical game-loop design.',
          'Objective: Implement multiple betting games with reliable win/loss logic and persistent session outcomes.',
          'Implementation: Built randomized game mechanics, bankroll validation rules, and file-based history storage.',
          'Outcome: Completed a multi-game simulator demonstrating end-to-end C++ control flow and data handling.',
        ],
      },
      ko: {
        description:
          '확률 기반 게임 루프, 자금(Bankroll) 상태 관리, 파일 기반 세션 기록을 구현한 C++ 카지노 스타일 시뮬레이터입니다.',
        points: [
          '문제: 실전 게임 루프 설계를 통해 C++ 기초 역량을 다질 수 있는 프로젝트가 필요했습니다.',
          '목표: 정확한 승패 판정과 영구 세션 기록을 지원하는 다중 베팅 게임을 구현합니다.',
          '구현: 난수 기반 게임 메커니즘, 자금 검증 규칙, 파일 입출력 기반 히스토리 저장 기능을 개발했습니다.',
          '결과: C++ 제어 흐름과 데이터 처리를 종합적으로 보여주는 멀티 게임 시뮬레이터를 완성했습니다.',
        ],
      },
      ja: {
        description:
          '確率ベースのゲームループ、所持金ルール、ファイルベースの履歴保存を実装したC++カジノシミュレーターです。',
        points: [
          '課題: 実践的なゲームループ設計を通じてC++の基礎力を強化するプロジェクトが必要でした。',
          '目標: 正確な勝敗判定と永続的なセッション履歴を備えた複数ベッティングゲームを実装。',
          '実装: 乱数ゲームロジック、資金管理ルール、ファイルI/Oによる履歴保存システムを構築。',
          '成果: C++の制御フローとデータ処理を一貫して実証するマルチゲームシミュレーターを完成。',
        ],
      },
    },
  },
];

export type BookBlock =
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'code'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string };

export interface BookPage {
  title: string;
  blocks: BookBlock[];
}

export interface BookSpinePalette {
  cover: string;
  highlight: string;
  shadow: string;
  band: string;
}

export const BOOK_SPINE_PALETTES: BookSpinePalette[] = [
  { cover: '#2f6d78', highlight: '#4a9aa8', shadow: '#1c444c', band: '#e6c15a' }, // Warped / Cyan
  { cover: '#7e2a2a', highlight: '#ad3f3f', shadow: '#4c1616', band: '#f0cf6b' }, // Crimson
  { cover: '#2f6a3c', highlight: '#48995a', shadow: '#1b4023', band: '#e6c15a' }, // Emerald
  { cover: '#5f3b7d', highlight: '#8959b0', shadow: '#38204c', band: '#f0cf6b' }, // Amethyst
  { cover: '#2c4a82', highlight: '#456eb8', shadow: '#192c50', band: '#e6c15a' }, // Lapis
  { cover: '#7d4c27', highlight: '#a86b3c', shadow: '#4c2c14', band: '#f0cf6b' }, // Leather
];

export interface BlogBook {
  slug: string;
  date: string;
  tags: string[];
  spinePalette?: BookSpinePalette;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  pages: Record<Lang, BookPage[]>;
}

export const blogBooksData: BlogBook[] = [
  {
    slug: 'home-server',
    date: '2026-05-20',
    tags: ['Devlog', 'Linux', 'AI Engineering', 'Homelab'],
    title: {
      en: 'Home Server Devlog',
      ko: '홈 서버 구축기',
      ja: '自宅サーバー開発ログ',
    },
    summary: {
      en: 'Turning an old laptop into a Debian Linux server, Tailscale mesh, and local AI lab.',
      ko: '오래된 노트북을 데비안 리눅스 서버와 Tailscale 메시, 로컬 AI 실험실로 탈바꿈시킨 기록.',
      ja: '古いノートPCをDebian Linuxサーバー、Tailscaleメッシュ、ローカルAI実験室へ改造した記録。',
    },
    pages: {
      en: [
        {
          title: 'I. Introduction',
          blocks: [
            {
              type: 'image',
              src: '/images/linux.jpg',
              alt: 'Linux server setup on an old laptop',
              caption: 'Old laptop repurposed as an always-on Debian host',
            },
            {
              type: 'quote',
              text: "Let's turn an old laptop into a home server and see where it goes.",
            },
            {
              type: 'paragraph',
              text: 'At first, I only wanted somewhere to host my portfolio. After installing Debian Linux, configuring remote mesh access, and testing local AI tools, it evolved into a personal engineering lab.',
            },
          ],
        },
        {
          title: 'II. Repurposing Hardware',
          blocks: [
            {
              type: 'subheading',
              text: 'Initial Lab Goals',
            },
            {
              type: 'list',
              items: [
                'Learn Debian Linux properly through daily debugging',
                'Experiment with local AI & LLM deployment',
                'Understand real backend & networking infrastructure',
              ],
            },
            {
              type: 'subheading',
              text: 'Installing Debian',
            },
            {
              type: 'paragraph',
              text: 'Flashed the Debian ISO via Rufus, booted from USB, configured user accounts and system services, and learned partitioning, apt package management, and systemd logs by trial and error.',
            },
          ],
        },
        {
          title: 'III. Partition Confusion',
          blocks: [
            {
              type: 'paragraph',
              text: 'Right after installation, the root filesystem (/) filled up fast at 10GB while /srv sat untouched with over 100GB free.',
            },
            {
              type: 'code',
              text: '/       -> 10GB  (OS + system files)\n/var    -> 4GB\n/srv    -> 100GB+ (Projects, AI models)',
            },
            {
              type: 'paragraph',
              text: 'Instead of resizing partitions recklessly, I adopted server conventions: keeping OS files on / and placing models, apps, and deployments cleanly under /srv and /media.',
            },
          ],
        },
        {
          title: 'IV. SSH & Tailscale',
          blocks: [
            {
              type: 'paragraph',
              text: 'SSH became my daily management workflow using scp, rsync, systemctl, and journalctl.',
            },
            {
              type: 'code',
              text: 'ssh sduphy@homelab\nsystemctl status ollama\njournalctl -u nginx -f',
            },
            {
              type: 'paragraph',
              text: 'Rather than exposing router ports publicly, Tailscale created a zero-trust private mesh network so my MacBook and homelab communicate securely from anywhere.',
            },
          ],
        },
        {
          title: 'V. Power & Local AI',
          blocks: [
            {
              type: 'subheading',
              text: 'Preventing Suspend',
            },
            {
              type: 'code',
              text: 'xset s off && xset -dpms\nHandleLidSwitch=ignore\nIdleAction=ignore',
            },
            {
              type: 'subheading',
              text: 'Local LLM Stack',
            },
            {
              type: 'paragraph',
              text: 'After resolving x11vnc display permissions and making the laptop stay awake permanently, I deployed Ollama paired with a browser WebUI to test local model inference limits.',
            },
          ],
        },
        {
          title: 'VI. Stack & Roadmap',
          blocks: [
            {
              type: 'subheading',
              text: 'Current Homelab Stack',
            },
            {
              type: 'list',
              items: [
                'Infra: Debian Linux, Docker, Nginx, Tailscale, Cloudflare Tunnel',
                'AI: FastAPI, Ollama, LangChain, RAG pipelines',
              ],
            },
            {
              type: 'quote',
              text: 'Engineering is rarely a straight line.',
            },
            {
              type: 'paragraph',
              text: 'Most real learning came from breaking configs, reading logs at 2 AM, and connecting Linux, networking, and AI concepts together. Thanks for reading!',
            },
          ],
        },
      ],
      ko: [
        {
          title: 'I. 시작하며',
          blocks: [
            {
              type: 'image',
              src: '/images/linux.jpg',
              alt: '오래된 노트북 리눅스 서버 구성',
              caption: '상시 가동 데비안 호스트로 재탄생한 구형 노트북',
            },
            {
              type: 'quote',
              text: '오래된 노트북을 홈 서버로 만들어서 어디까지 갈 수 있는지 보자.',
            },
            {
              type: 'paragraph',
              text: '처음엔 포트폴리오 호스팅을 위해 시작했지만, 데비안 리눅스를 설치하고 원격 메시 네트워크와 로컬 AI 도구를 다루면서 개인 엔지니어링 실험실로 발전했습니다.',
            },
          ],
        },
        {
          title: 'II. 하드웨어 재활용',
          blocks: [
            {
              type: 'subheading',
              text: '초기 목표',
            },
            {
              type: 'list',
              items: [
                '실전 디버깅을 통해 데비안 리눅스 제대로 익히기',
                '로컬 AI 및 LLM 배포 실험하기',
                '실제 백엔드 및 네트워크 인프라 이해하기',
              ],
            },
            {
              type: 'subheading',
              text: '데비안 설치',
            },
            {
              type: 'paragraph',
              text: 'Rufus로 USB 부팅 디스크를 제작해 데비안을 설치하고, 파티션 구성과 패키지 관리, systemd 로그 분석을 직접 부딪히며 익혔습니다.',
            },
          ],
        },
        {
          title: 'III. 파티션 구조 파악',
          blocks: [
            {
              type: 'paragraph',
              text: '설치 직후 루트(/) 용량이 10GB밖에 안 되어 금방 가득 찬 반면, /srv 파티션에는 100GB 이상이 남아 있었습니다.',
            },
            {
              type: 'code',
              text: '/       -> 10GB  (OS 및 시스템 파일)\n/var    -> 4GB\n/srv    -> 100GB+ (프로젝트, AI 모델)',
            },
            {
              type: 'paragraph',
              text: '무작정 파티션을 재조정하는 대신 서버 표준 관례를 따라 OS는 /에 두고, 프로젝트와 모델 데이터는 /srv와 /media로 분리 배치했습니다.',
            },
          ],
        },
        {
          title: 'IV. SSH & Tailscale',
          blocks: [
            {
              type: 'paragraph',
              text: 'scp, rsync, systemctl, journalctl을 활용한 SSH 원격 관리가 기본 작업 흐름이 되었습니다.',
            },
            {
              type: 'code',
              text: 'ssh sduphy@homelab\nsystemctl status ollama\njournalctl -u nginx -f',
            },
            {
              type: 'paragraph',
              text: '포트 포워딩으로 SSH를 외부에 노출하는 대신 Tailscale 제로트러스트 메시 VPN을 도입해 어디서나 안전하게 접속할 수 있게 구성했습니다.',
            },
          ],
        },
        {
          title: 'V. 전원 관리 & 로컬 AI',
          blocks: [
            {
              type: 'subheading',
              text: '절전 모드 해제',
            },
            {
              type: 'code',
              text: 'xset s off && xset -dpms\nHandleLidSwitch=ignore\nIdleAction=ignore',
            },
            {
              type: 'subheading',
              text: '로컬 LLM 환경',
            },
            {
              type: 'paragraph',
              text: 'x11vnc 권한 문제를 해결하고 노트북 덮개를 닫아도 꺼지지 않게 설정한 뒤, Ollama와 WebUI를 올려 로컬 LLM 추론 한계를 테스트했습니다.',
            },
          ],
        },
        {
          title: 'VI. 현재 스택 & 마무리',
          blocks: [
            {
              type: 'subheading',
              text: '현재 홈랩 스택',
            },
            {
              type: 'list',
              items: [
                '인프라: Debian Linux, Docker, Nginx, Tailscale, Cloudflare Tunnel',
                'AI: FastAPI, Ollama, LangChain, RAG 파이프라인',
              ],
            },
            {
              type: 'quote',
              text: '엔지니어링은 결코 직선으로만 나아가지 않는다.',
            },
            {
              type: 'paragraph',
              text: '새벽 2시에 설정 오류를 고치고 로그를 추적하며 배운 것들이 가장 큰 자산이 되었습니다. 읽어주셔서 감사합니다!',
            },
          ],
        },
      ],
      ja: [
        {
          title: 'I. はじめに',
          blocks: [
            {
              type: 'image',
              src: '/images/linux.jpg',
              alt: '古いノートPCでのLinuxサーバー構築',
              caption: '常時稼働Debianホストとして生まれ変わった旧ノートPC',
            },
            {
              type: 'quote',
              text: '古いノートPCを自宅サーバーにして、どこまでできるか試してみよう。',
            },
            {
              type: 'paragraph',
              text: '最初はポートフォリオ公開のために始めましたが、Debian Linuxの導入やメッシュVPN、ローカルAIツールの検証を通じて個人エンジニアリング実験室へと進化しました。',
            },
          ],
        },
        {
          title: 'II. ハードウェア再生',
          blocks: [
            {
              type: 'subheading',
              text: '初期の目標',
            },
            {
              type: 'list',
              items: [
                '日々のデバッグを通じてDebian Linuxを習得する',
                'ローカルAI・LLMのデプロイを実験する',
                '実用的なバックエンドとネットワーク基盤を理解する',
              ],
            },
            {
              type: 'subheading',
              text: 'Debianの導入',
            },
            {
              type: 'paragraph',
              text: 'RufusでUSBメディアを作成してDebianをインストールし、パーティション設計やパッケージ管理、systemdのログ確認を試行錯誤しながら学びました。',
            },
          ],
        },
        {
          title: 'III. パーティション設計',
          blocks: [
            {
              type: 'paragraph',
              text: '導入直後、ルート領域(/)が10GBですぐ満杯になる一方、/srvには100GB以上の空きがあることに気づきました。',
            },
            {
              type: 'code',
              text: '/       -> 10GB  (OS・システムファイル)\n/var    -> 4GB\n/srv    -> 100GB+ (プロジェクト・AIモデル)',
            },
            {
              type: 'paragraph',
              text: '無理にサイズ変更をするのではなくサーバー運用の定石に従い、OSは/に残してモデルやアプリを/srvと/mediaへ分離配置しました。',
            },
          ],
        },
        {
          title: 'IV. SSH & Tailscale',
          blocks: [
            {
              type: 'paragraph',
              text: 'scp、rsync、systemctl、journalctlを用いたSSH経由のリモート管理が日常の運用フローになりました。',
            },
            {
              type: 'code',
              text: 'ssh sduphy@homelab\nsystemctl status ollama\njournalctl -u nginx -f',
            },
            {
              type: 'paragraph',
              text: 'ポート開放でSSHを直接公開する代わりにTailscaleを導入し、ゼロトラストのプライベートメッシュ経由で外出先からも安全に接続できるようになりました。',
            },
          ],
        },
        {
          title: 'V. スリープ対策 & AI',
          blocks: [
            {
              type: 'subheading',
              text: '常時稼働設定',
            },
            {
              type: 'code',
              text: 'xset s off && xset -dpms\nHandleLidSwitch=ignore\nIdleAction=ignore',
            },
            {
              type: 'subheading',
              text: 'ローカルLLM環境',
            },
            {
              type: 'paragraph',
              text: 'x11vncの権限エラーを解決し蓋を閉じてもスリープしない設定を整えた後、OllamaとWebUIを導入してローカル推論の限界を検証しました。',
            },
          ],
        },
        {
          title: 'VI. 技術構成と今後',
          blocks: [
            {
              type: 'subheading',
              text: '現在のホームラボ構成',
            },
            {
              type: 'list',
              items: [
                'インフラ: Debian Linux, Docker, Nginx, Tailscale, Cloudflare Tunnel',
                'AI: FastAPI, Ollama, LangChain, RAGパイプライン',
              ],
            },
            {
              type: 'quote',
              text: 'エンジニアリングの道は決して一直線ではない。',
            },
            {
              type: 'paragraph',
              text: '深夜2時に設定ミスやログと向き合った経験こそが一番の学びになりました。最後までお読みいただきありがとうございます！',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'lol-pro-intelligence',
    date: '2026-11-20',
    tags: ['WIP', 'Devlog', 'Python', 'FastAPI', 'React', 'Machine Learning', 'Esports'],
    title: {
      en: 'LoL Pro Intelligence Devlog (WIP)',
      ko: 'LoL 프로 경기 인텔리전스 개발기 (WIP)',
      ja: 'LoLプロ競技インテリジェンス開発ログ (WIP)',
    },
    summary: {
      en: 'Engineering an authentic 20-turn draft engine, ML win probability model, Fearless series mode, and pro scouting console.',
      ko: '20단계 대회 밴픽 엔진, 머신러닝 승률 모델, 피어리스 다전제 모드 및 프로 팀 스카우팅 콘솔 개발 기록.',
      ja: '20手順の公式ドラフトエンジン、ML勝率モデル、フィアレス連戦モード、プロチーム分析コンソールの開発記録。',
    },
    pages: {
      en: [
        {
          title: 'I. Beyond Raw Data',
          blocks: [
            {
              type: 'image',
              src: '/images/lol-meta.png',
              alt: 'LoL Pro Intelligence Role Meta Directory preview',
              caption: 'Telemetry-driven Role Meta Directory and why-meta analysis',
            },
            {
              type: 'quote',
              text: 'Raw numbers tell you what happened. Competitive intelligence explains why it matters.',
            },
            {
              type: 'paragraph',
              text: 'Competitive League of Legends produces hundreds of thousands of data points across tournaments and patches. Yet solo-queue tier lists fail to reflect professional draft realities, while raw spreadsheets overwhelm analysts without actionable guidance.',
            },
            {
              type: 'paragraph',
              text: 'The goal of this project was to turn 199,000+ pro matches into a decisive loop: Data -> Pattern -> Explanation -> Decision.',
            },
          ],
        },
        {
          title: 'II. Tournament Draft Engine',
          blocks: [
            {
              type: 'subheading',
              text: 'Authentic 20-Turn Snake Sequence',
            },
            {
              type: 'list',
              items: [
                'Ban Phase 1 (6 bans) -> Pick Phase 1 (6 picks)',
                'Ban Phase 2 (4 bans) -> Pick Phase 2 (4 picks)',
                'Bipartite role matching to automatically assign optimal positions (TOP, JG, MID, ADC, SUP)',
                'Interactive drag-and-drop allowing analysts to test flex picks and role swaps on the fly',
              ],
            },
            {
              type: 'code',
              text: '// Bipartite matching for optimal team roles\nroles = DraftEngine.assign_team_roles(picks)\n\n// Turn-by-turn ML win probability prediction\nprob = MLEngine.predict_draft_probability(blue, red)',
            },
            {
              type: 'paragraph',
              text: 'A synchronous rapid-click guard and snapshot history stack allow analysts to undo steps or clear any pick/ban slot at any stage without losing draft state.',
            },
          ],
        },
        {
          title: 'III. Calibrated ML Win Probability',
          blocks: [
            {
              type: 'subheading',
              text: 'Feature Attribution & Role Fitness',
            },
            {
              type: 'paragraph',
              text: 'Trained a calibrated gradient boosted classifier on 18,000+ competitive drafts. Instead of naive champion win rates, the model synthesizes holistic team dynamics:',
            },
            {
              type: 'list',
              items: [
                'Lane matchup advantages and GD@15 empirical counter differentials',
                'Ally duo synergy lifts and layered crowd control chains',
                'Damage profile balancing (AD vs AP vs True damage distribution)',
                'Scaling curves and frontline engage reliability',
              ],
            },
            {
              type: 'paragraph',
              text: 'A live mid-draft favor bar dynamically evaluates turns 1 through 20 as picks and bans lock in, providing instant feedback on team composition strength.',
            },
          ],
        },
        {
          title: 'IV. Fearless Draft Series Mode',
          blocks: [
            {
              type: 'subheading',
              text: 'Multi-Game Series Lockouts',
            },
            {
              type: 'paragraph',
              text: 'As major regional leagues and international tournaments transition to Fearless Draft rules, champions picked in earlier games of a series are permanently locked out from subsequent games.',
            },
            {
              type: 'list',
              items: [
                'Chronological series grouping: Game 1, Game 2, Game 3...',
                'Visual diagonal strike badges with Blue/Red side borders',
                'Direct drag-and-drop from the champion pool onto the Fearless series lockout strip',
                'Preset match importer auto-locking previous games when replaying series sets',
              ],
            },
            {
              type: 'code',
              text: 'fearless_locked = [c for game in earlier_games for c in game.picks]\navailable_pool = full_roster.difference(fearless_locked)',
            },
          ],
        },
        {
          title: 'V. Bracket Enrichment & Telemetry',
          blocks: [
            {
              type: 'subheading',
              text: 'Leaguepedia Cargo Pipeline',
            },
            {
              type: 'paragraph',
              text: 'To enrich draft presets with genuine tournament context beyond generic match IDs, built an automated ingestion pipeline querying Leaguepedia Cargo API tables.',
            },
            {
              type: 'paragraph',
              text: 'Enriched 4,091 pro matches with verified tournament stage metadata (e.g. Quarterfinals, Lower Bracket Semifinals, Swiss Round 3), cached offline in match_brackets.csv for zero-latency lookups and infinite scroll navigation across 9,000+ presets.',
            },
            {
              type: 'paragraph',
              text: 'Automated repository refresh detects stale derived CSVs on server boot, ensuring match telemetry and draft records stay synchronized without manual rebuilds.',
            },
          ],
        },
        {
          title: 'VI. Team & Player Scouting',
          blocks: [
            {
              type: 'subheading',
              text: 'Pro Team Intelligence Console',
            },
            {
              type: 'paragraph',
              text: 'Consolidated single-champion telemetry (teammate synergies and patch-by-patch trendlines) into the Role Meta drawer, freeing the Scouting Console to become a dedicated pro team intelligence hub:',
            },
            {
              type: 'list',
              items: [
                'Side-Split KPIs: Overall, Blue Side, and Red Side win rates and game counts',
                'Opponent Target Bans: Identifying champions opposing teams consistently ban against the squad',
                'Team Priority Picks: First-rotation comfort and meta priority champions',
                '5-Role Active Roster: Individual player KDA, win rates, and signature champion pools',
              ],
            },
            {
              type: 'quote',
              text: 'From raw match sheets to instantaneous tournament decisions.',
            },
          ],
        },
      ],
      ko: [
        {
          title: 'I. 단순 통계를 넘어서',
          blocks: [
            {
              type: 'image',
              src: '/images/lol-meta.png',
              alt: 'LoL 프로 경기 인텔리전스 역할별 메타 디렉토리',
              caption: '텔레메트리 기반 역할별 메타 디렉토리 및 상세 분석',
            },
            {
              type: 'quote',
              text: '단순한 숫자는 과거를 말해주지만, 경쟁 인텔리전스는 그 이유를 설명합니다.',
            },
            {
              type: 'paragraph',
              text: '프로 리그 오브 레전드 경기는 매 대회와 패치마다 수십만 개의 데이터 포인트를 만듭니다. 그러나 솔로 랭크 티어 리스트는 프로 대회의 전략을 설명하지 못하고, 원시 통계 시트는 너무 방대해 실전에서 직관적인 판단을 내리기 어렵습니다.',
            },
            {
              type: 'paragraph',
              text: '이 프로젝트의 목표는 199,000건 이상의 프로 경기 데이터를 데이터 -> 패턴 -> 설명 -> 결정으로 이어지는 실시간 분석 루프로 전환하는 것입니다.',
            },
          ],
        },
        {
          title: 'II. 대회 밴픽 엔진',
          blocks: [
            {
              type: 'subheading',
              text: '20단계 정통 스네이크 밴픽 시뮬레이터',
            },
            {
              type: 'list',
              items: [
                '밴 1단계(6밴) -> 픽 1단계(6픽)',
                '밴 2단계(4밴) -> 픽 2단계(4픽)',
                '이분 매칭 알고리즘을 통한 최적 포지션(탑, 정글, 미드, 원딜, 서폿) 자동 정렬',
                '플렉스 픽과 라인 스왑을 즉시 검증할 수 있는 인터랙티브 드래그 앤 드롭',
              ],
            },
            {
              type: 'code',
              text: '// 이분 매칭 기반 팀 역할 최적 배정\nroles = DraftEngine.assign_team_roles(picks)\n\n// 턴별 ML 실시간 승률 추정\nprob = MLEngine.predict_draft_probability(blue, red)',
            },
            {
              type: 'paragraph',
              text: '동기식 고속 클릭 방지 가드와 30단계 스냅샷 히스토리 스택을 적용해 언제든 특정 슬롯을 지우거나 되돌릴 수 있습니다.',
            },
          ],
        },
        {
          title: 'III. 정밀 머신러닝 승률 모델',
          blocks: [
            {
              type: 'subheading',
              text: '특성 기여도 분석과 역할 적합도',
            },
            {
              type: 'paragraph',
              text: '18,000회 이상의 실제 프로 밴픽 데이터를 기반으로 그래디언트 부스팅 분류기를 학습시켰습니다. 단순 승률 나열이 아닌 팀 조합의 복합적 역학을 평가합니다:',
            },
            {
              type: 'list',
              items: [
                '라인전 상성 우위 및 15분 골드 격차(GD@15) 실증 카운터 지표',
                '아군 듀오 시너지 승률 리프트 및 군중 제어(CC) 연계성',
                '피해 유형 밸런스(AD / AP / 고정 피해 비율 분배)',
                '후반 성장 곡선 및 1열 이니시에이팅 안정성',
              ],
            },
            {
              type: 'paragraph',
              text: '밴픽이 진행되는 1턴부터 20턴까지 실시간 승률 게이지가 즉각 갱신되어 조합 완성도에 대한 직관적인 피드백을 제공합니다.',
            },
          ],
        },
        {
          title: 'IV. 피어리스(Fearless) 다전제 모드',
          blocks: [
            {
              type: 'subheading',
              text: '다전제 챔피언 누적 잠금',
            },
            {
              type: 'paragraph',
              text: '글로벌 주요 리그와 국제 대회에 도입된 피어리스 드래프트 규정에 맞춰, 이전 세트에서 선택한 챔피언이 이후 세트에서 영구 잠금되는 시스템을 구축했습니다.',
            },
            {
              type: 'list',
              items: [
                '세트별 순차 그룹핑: 1세트, 2세트, 3세트...',
                '블루/레드 사이드 테두리와 붉은 사선 스트라이크 배지',
                '챔피언 풀에서 피어리스 스트립으로 직접 드래그 앤 드롭 잠금',
                '실제 대회 다전제 프리셋 불러오기 시 이전 세트 픽 자동 동기화',
              ],
            },
            {
              type: 'code',
              text: 'fearless_locked = [c for game in earlier_games for c in game.picks]\navailable_pool = full_roster.difference(fearless_locked)',
            },
          ],
        },
        {
          title: 'V. 브래킷 데이터 파이프라인',
          blocks: [
            {
              type: 'subheading',
              text: 'Leaguepedia Cargo API 연동',
            },
            {
              type: 'paragraph',
              text: '단순 매치 ID를 넘어 경기 프리셋에 풍부한 대회 맥락을 부여하기 위해 Leaguepedia Cargo API 수집 파이프라인을 구축했습니다.',
            },
            {
              type: 'paragraph',
              text: '4,091건의 프로 경기에 8강, 4강, 스위스 스테이지 등 정확한 토너먼트 라운드 라벨을 매핑하고 match_brackets.csv로 오프라인 캐싱하여 9,000개 이상의 프리셋을 지연 없이 무한 스크롤할 수 있도록 최적화했습니다.',
            },
            {
              type: 'paragraph',
              text: '서버 시작 시 원본 데이터의 타임스탬프를 감지해 파생 CSV 테이블을 자동 갱신하는 핫 리프레시 구조를 적용했습니다.',
            },
          ],
        },
        {
          title: 'VI. 팀 및 선수 스카우팅 콘솔',
          blocks: [
            {
              type: 'subheading',
              text: '프로 팀 전력 분석 허브',
            },
            {
              type: 'paragraph',
              text: '단일 챔피언 상세 지표(듀오 시너지, 패치별 추세선)를 역할 메타 서랍으로 통합하고, 스카우팅 콘솔을 199,000개 경기 데이터 기반의 팀·선수 전력 분석 전용 허브로 고도화했습니다:',
            },
            {
              type: 'list',
              items: [
                '진영별 승률 지표: 종합, 블루 진영, 레드 진영 승률 및 경기 수',
                '상대 팀의 타깃 밴: 상대 팀들이 특정 팀을 상대로 집중 견제하는 밴 카드',
                '팀 핵심 선픽: 팀이 선호하는 1순위 시그니처 픽',
                '5개 포지션 현역 로스터: 선수별 KDA, 승률 및 모스트 챔피언 풀',
              ],
            },
            {
              type: 'quote',
              text: '원시 경기 기록지에서 즉각적인 대회 의사결정으로.',
            },
          ],
        },
      ],
      ja: [
        {
          title: 'I. 単なる統計を超えて',
          blocks: [
            {
              type: 'image',
              src: '/images/lol-meta.png',
              alt: 'LoLプロ競技インテリジェンス ロール別メタディレクトリ',
              caption: 'テレメトリ主導のロール別メタディレクトリと分析ドロワー',
            },
            {
              type: 'quote',
              text: '数値は過去の事実を語るが、競技インテリジェンスはその理由を解き明かす。',
            },
            {
              type: 'paragraph',
              text: 'プロのLeague of Legendsは大会やパッチごとに膨大なデータを生み出します。しかしソロキューの評価表はプロのドラフト戦術を反映できず、生のスプレッドシートは直感的な判断を妨げます。',
            },
            {
              type: 'paragraph',
              text: '本プロジェクトの目的は、199,000件超のプロ試合記録を「データ -> パターン -> 説明 -> 意思決定」という迅速なループへ昇華させることです。',
            },
          ],
        },
        {
          title: 'II. 大会ドラフトエンジン',
          blocks: [
            {
              type: 'subheading',
              text: '20手順の公式スネークドラフト再現',
            },
            {
              type: 'list',
              items: [
                'バン第1段階（6バン） -> ピック第1段階（6ピック）',
                'バン第2段階（4バン） -> ピック第2段階（4ピック）',
                '二部マッチングにより最適なポジション（TOP、JG、MID、ADC、SUP）へ自動整列',
                'フレックス選択やレーンスワップをその場で検証できるドラッグ＆ドロップ',
              ],
            },
            {
              type: 'code',
              text: '// 二部マッチングによるチームロール自動割当\nroles = DraftEngine.assign_team_roles(picks)\n\n// ターン毎のML勝率リアルタイム推計\nprob = MLEngine.predict_draft_probability(blue, red)',
            },
            {
              type: 'paragraph',
              text: '同期式の高速連打防止ガードと30段階のスナップショット履歴を備え、ドラフト状態を崩さずに個別枠の解除や巻き戻しが可能です。',
            },
          ],
        },
        {
          title: 'III. 高精度ML勝率推計',
          blocks: [
            {
              type: 'subheading',
              text: '特徴量寄与度とロール適合度',
            },
            {
              type: 'paragraph',
              text: '18,000件超の実戦バンピックを学習した勾配ブースティング分類器を搭載。単純な勝率集計ではなく、チーム構成の総合力・相性を多角的に評価します:',
            },
            {
              type: 'list',
              items: [
                'レーンマッチアップ優位性と15分ゴールド差（GD@15）実証データ',
                '味方デュオシナジー効果とCCチェーンの重なり',
                'ダメージ種別バランス（物理／魔法／確定ダメージ配分）',
                'レイトゲームスケーリングと前衛イニシエート信頼度',
              ],
            },
            {
              type: 'paragraph',
              text: '1手目から20手目までリアルタイムで勝率バーが変動し、ピックが進むにつれて構成の完成度を直感的に把握できます。',
            },
          ],
        },
        {
          title: 'IV. フィアレス（Fearless）連戦モード',
          blocks: [
            {
              type: 'subheading',
              text: 'シリーズ累計ピック制限',
            },
            {
              type: 'paragraph',
              text: '主要地域リーグや国際大会で採用が進むフィアレスドラフトに対応し、同一シリーズ内の前セットで使用したチャンピオンを次回以降永久ロックする仕組みを実装しました。',
            },
            {
              type: 'list',
              items: [
                'セット別の時系列グループ表示（Game 1、Game 2、Game 3...）',
                'ブルー・レッド陣営枠線と赤の斜線ストライク表示',
                'チャンピオン一覧からフィアレス枠への直感的なドラッグ＆ドロップ',
                '大会プリセット読み込み時に連戦の既出ピックを自動同期',
              ],
            },
            {
              type: 'code',
              text: 'fearless_locked = [c for game in earlier_games for c in game.picks]\navailable_pool = full_roster.difference(fearless_locked)',
            },
          ],
        },
        {
          title: 'V. トーナメント情報連携パイプライン',
          blocks: [
            {
              type: 'subheading',
              text: 'Leaguepedia Cargo API連携',
            },
            {
              type: 'paragraph',
              text: '試合プリセットに大会コンテキストを付与するため、Leaguepedia Cargo APIから情報を取得するデータ収集パイプラインを構築しました。',
            },
            {
              type: 'paragraph',
              text: '4,091試合に準々決勝、準決勝、スイスステージなどの正確なラウンド情報を付与し、match_brackets.csvへオフライン保存。9,000件超のプリセットをゼロ遅延で無限スクロール閲覧できます。',
            },
            {
              type: 'paragraph',
              text: '起動時に更新時刻を比較して派生CSVを自動生成するリフレッシュ機能を備え、最新データを常に同期維持します。',
            },
          ],
        },
        {
          title: 'VI. チーム・選手分析コンソール',
          blocks: [
            {
              type: 'subheading',
              text: 'プロチームインテリジェンス',
            },
            {
              type: 'paragraph',
              text: '個別チャンピオンの深掘り（味方シナジーやパッチ別推移）をロールメタドロワーへ集約し、スカウティング画面を199,000試合に基づくチーム・選手分析専用ハブへ再構築しました:',
            },
            {
              type: 'list',
              items: [
                '陣営別勝率KPI: 総合勝率、ブルー側勝率、レッド側勝率および試合数',
                '相手チームの警戒バン: 対戦相手が当該チームに対して集中的に行うターゲットバン',
                'チーム最優先ピック: 初手ローテーションで優先確保する得意チャンピオン',
                '5ポジション現役ロスター: 各選手のKDA、勝率およびシグネチャーチャンピオン',
              ],
            },
            {
              type: 'quote',
              text: '膨大な試合記録から、迅速かつ的確な大会意思決定へ。',
            },
          ],
        },
      ],
    },
  },
];
