import { RowData } from "@/components/dynamic-row";

export const pageMapper = {
  "/": ["Store", "/"],
  "/dev": ["Dev Dashboard", "/dev"],
  "/dev/api": ["Api Keys", "/dev/api"],
  "/agents": ["My Agents", "/agents"],
  "/agent": ["Agent Page", "/agent"],
  "/workflows": ["Workflows", "/workflows"],
  "/ans": ["ANS", "/ans"],
  "/stake": ["Stake", "/stake"],
  "/auth": ["Authentication", "/auth"],
}

interface SidebarLink {
  name: string;
  icon?: string;
  href: string;
  label?: string;
  sublinks?: {
    name: string;
    href: string;
  }[];
}

export const sidebarLinks: SidebarLink[] = [
  {
    name: "Store",
    icon: "Store",
    href: "/",
    label: "Beta",
  },
  {
    name: "Dev Dashboard",
    icon: "LayoutGrid",
    href: "/dev",
    label: "Beta",
    sublinks: [
      {
      name: "API keys",
      href: "/dev/api",
      },
    ],
  },
  {
    name: "My Agents",
    icon: "Bot",
    href: "/agents",
    label: "Coming Soon",
  },
  {
    name: "Workflows",
    icon: "Workflow",
    href: "https://youtu.be/dQw4w9WgXcQ?si=_uPPGO7sZ_F2UXfE",
    label: "Coming Soon",
  },
  {
    name: "ANS",
    icon: "ScrollText",
    href: "https://youtu.be/dQw4w9WgXcQ?si=_uPPGO7sZ_F2UXfE",
    label: "Coming Soon",
  },
  {
    name: "Stake",
    icon: "Settings",
    href: "https://youtu.be/dQw4w9WgXcQ?si=_uPPGO7sZ_F2UXfE",
    label: "Coming Soon",
  },
];


export const aiModels = [
  {
    id: 1,
    creator: "alice_crypto",
    name: "Token Hunter Pro",
    description:
      "Advanced trading bot that monitors multiple DEXs for profitable arbitrage opportunities",
    readme:
      "# Token Hunter Pro\n\nThis workflow automatically scans for arbitrage opportunities across different exchanges and executes trades when profitable conditions are met.",
    environmentVars: {
      API_KEY: "pk_live_123456789",
      WALLET_PRIVATE_KEY: "0x...",
      MAX_SLIPPAGE: "0.5",
    },
    params: {
      minProfitThreshold: 0.02,
      maxTradeAmount: 1000,
      exchangePairs: ["uniswap", "sushiswap", "pancakeswap"],
    },
    port: 3001,
    tags: "defi,arbitrage,trading,automation",
    runs: 342,
    snapshotId: "snap_hunter_v1_2",
    r2Id: "r2_hunter_storage_001",
    ready: true,
    costPerExecution: 25,
  },
  {
    id: 2,
    creator: "bob_defi",
    name: "NFT Sniper Elite",
    description:
      "Lightning-fast NFT minting and sniping bot for high-value collections",
    readme:
      "# NFT Sniper Elite\n\nMonitors upcoming NFT drops and executes instant minting when collections go live.",
    environmentVars: {
      OPENSEA_API_KEY: "os_api_789xyz",
      ETH_NODE_URL: "https://mainnet.infura.io/v3/...",
      GAS_PRICE_MULTIPLIER: "1.2",
    },
    params: {
      maxGasPrice: 50,
      targetCollections: ["coolcats", "bayc", "cryptopunks"],
      mintQuantity: 3,
    },
    port: 3002,
    tags: "nft,minting,blockchain,ethereum",
    runs: 156,
    snapshotId: "snap_nft_v2_1",
    r2Id: "r2_nft_storage_002",
    ready: true,
    costPerExecution: 45,
  },
  {
    id: 3,
    creator: "charlie_yield",
    name: "Yield Optimizer",
    description:
      "Automated yield farming strategy that maximizes returns across multiple protocols",
    readme:
      "# Yield Optimizer\n\nThis workflow automatically moves funds between different yield farming protocols to maximize APY.",
    environmentVars: {
      COMPOUND_API: "comp_api_456def",
      AAVE_ENDPOINT: "https://api.aave.com",
      REBALANCE_THRESHOLD: "2.0",
    },
    params: {
      minAPY: 5.0,
      rebalanceFrequency: "daily",
      supportedTokens: ["USDC", "DAI", "USDT", "ETH"],
    },
    port: 3003,
    tags: "defi,yield,farming,optimization",
    runs: 89,
    snapshotId: "snap_yield_v1_5",
    r2Id: "r2_yield_storage_003",
    ready: false,
    costPerExecution: 35,
  },
  {
    id: 4,
    creator: "diana_social",
    name: "Sentiment Analyzer",
    description:
      "Social media sentiment analysis for crypto market predictions",
    readme:
      "# Sentiment Analyzer\n\nAnalyzes Twitter, Reddit, and Discord sentiment to predict market movements.",
    environmentVars: {
      TWITTER_API_KEY: "tw_api_987ghi",
      REDDIT_CLIENT_ID: "reddit_123",
      DISCORD_BOT_TOKEN: "disc_456",
    },
    params: {
      sentimentThreshold: 0.7,
      timeWindow: "24h",
      platforms: ["twitter", "reddit", "discord"],
    },
    port: 3004,
    tags: "sentiment,analysis,social,prediction",
    runs: 234,
    snapshotId: "snap_sentiment_v3_0",
    r2Id: "r2_sentiment_storage_004",
    ready: true,
    costPerExecution: 15,
  },
  {
    id: 5,
    creator: "eve_security",
    name: "Smart Contract Auditor",
    description:
      "Automated smart contract vulnerability scanner and security auditor",
    readme:
      "# Smart Contract Auditor\n\nScans smart contracts for common vulnerabilities and security issues.",
    environmentVars: {
      ETHERSCAN_API_KEY: "etherscan_789jkl",
      SECURITY_DB_URL: "https://vulndb.security.com",
      ALERT_WEBHOOK: "https://hooks.slack.com/...",
    },
    params: {
      scanDepth: "deep",
      vulnerabilityTypes: ["reentrancy", "overflow", "access"],
      reportFormat: "json",
    },
    port: 3005,
    tags: "security,audit,blockchain,vulnerability",
    runs: 67,
    snapshotId: "snap_audit_v2_3",
    r2Id: "r2_audit_storage_005",
    ready: true,
    costPerExecution: 55,
  },
  {
    id: 6,
    creator: "frank_analytics",
    name: "Portfolio Tracker",
    description:
      "Real-time portfolio tracking and performance analytics across multiple wallets",
    readme:
      "# Portfolio Tracker\n\nTracks portfolio performance across multiple wallets and generates detailed analytics.",
    environmentVars: {
      MORALIS_API_KEY: "moralis_456mno",
      COINGECKO_API: "cg_api_789",
      DATABASE_URL: "postgresql://...",
    },
    params: {
      updateFrequency: "5min",
      supportedChains: ["ethereum", "polygon", "bsc"],
      reportingCurrency: "USD",
    },
    port: 3006,
    tags: "portfolio,tracking,analytics,defi",
    runs: 445,
    snapshotId: "snap_portfolio_v1_8",
    r2Id: "r2_portfolio_storage_006",
    ready: true,
    costPerExecution: 20,
  },
  {
    id: 7,
    creator: "grace_gaming",
    name: "GameFi Automator",
    description:
      "Automated gameplay and rewards collection for blockchain games",
    readme:
      "# GameFi Automator\n\nAutomates daily quests, battles, and reward collection in multiple blockchain games.",
    environmentVars: {
      GAME_API_KEYS: '{"axie": "axie_123", "splinterlands": "spl_456"}',
      WALLET_ADDRESSES: '["0x123...", "0x456..."]',
      AUTO_SELL_THRESHOLD: "100",
    },
    params: {
      gamesEnabled: ["axie-infinity", "splinterlands", "gods-unchained"],
      dailyEnergyLimit: 100,
      autoSellRewards: true,
    },
    port: 3007,
    tags: "gaming,gamefi,automation,rewards",
    runs: 178,
    snapshotId: "snap_gamefi_v2_0",
    r2Id: "r2_gamefi_storage_007",
    ready: false,
    costPerExecution: 30,
  },
  {
    id: 8,
    creator: "henry_bridge",
    name: "Cross-Chain Bridge Monitor",
    description:
      "Monitors cross-chain bridge transactions and alerts on anomalies",
    readme:
      "# Cross-Chain Bridge Monitor\n\nMonitors bridge transactions across different chains and detects suspicious activity.",
    environmentVars: {
      BRIDGE_APIS: '{"polygon": "poly_api_123", "arbitrum": "arb_api_456"}',
      ALERT_CHANNELS: '["slack", "telegram", "email"]',
      MONITORING_INTERVAL: "30",
    },
    params: {
      bridgeProtocols: ["polygon-pos", "arbitrum-one", "optimism"],
      alertThresholds: {
        largeTransaction: 100000,
        suspiciousPattern: 0.8,
      },
    },
    port: 3008,
    tags: "bridge,monitoring,security,cross-chain",
    runs: 312,
    snapshotId: "snap_bridge_v1_4",
    r2Id: "r2_bridge_storage_008",
    ready: true,
    costPerExecution: 40,
  },
  {
    id: 9,
    creator: "iris_dao",
    name: "DAO Governance Bot",
    description: "Automated voting and proposal analysis for DAO governance",
    readme:
      "# DAO Governance Bot\n\nAnalyzes DAO proposals and automatically votes based on predefined criteria.",
    environmentVars: {
      SNAPSHOT_API_KEY: "snapshot_789pqr",
      GOVERNANCE_TOKENS: '["UNI", "AAVE", "COMP"]',
      VOTING_WALLET: "0x789...",
    },
    params: {
      votingStrategy: "conservative",
      proposalAnalysisDepth: "detailed",
      autoVoteThreshold: 0.9,
    },
    port: 3009,
    tags: "dao,governance,voting,automation",
    runs: 98,
    snapshotId: "snap_dao_v3_2",
    r2Id: "r2_dao_storage_009",
    ready: true,
    costPerExecution: 12,
  },
];

export const recentAgents = [
  {
    id: 1,
    name: "GPT - 1.5 Email Writer",
    status: "Running",
    lastUpdate: "2 mins ago",
    type: "email",
    color: "cyan",
  },
  {
    id: 2,
    name: "GPT - 2.5 Twitter Writer",
    status: "Running",
    lastUpdate: "2 mins ago",
    type: "social",
    color: "cyan",
  },
  {
    id: 3,
    name: "GPT - 3.5 Email Writer",
    status: "Running",
    lastUpdate: "2 mins ago",
    type: "email",
    color: "cyan",
  },
  {
    id: 4,
    name: "GPT - 3.5 Email Writer",
    status: "Running",
    lastUpdate: "2 mins ago",
    type: "email",
    color: "cyan",
  },
  {
    id: 5,
    name: "Telegram Bot Guard",
    status: "11/57 executions",
    lastUpdate: "2 mins ago",
    type: "bot",
    color: "cyan",
  },
  {
    id: 6,
    name: "Telegram Bot Guard",
    status: "Error",
    lastUpdate: "2 mins ago",
    type: "bot",
    color: "cyan",
  },
  {
    id: 7,
    name: "Discord Bot",
    status: "21/57 executions",
    lastUpdate: "12 mins ago",
    type: "bot",
    color: "cyan",
  },
  {
    id: 8,
    name: "Discord Bot",
    status: "42/57 executions",
    lastUpdate: "12 mins ago",
    type: "bot",
    color: "cyan",
  },
  {
    id: 9,
    name: "Telegram Bot Guard",
    status: "Error",
    lastUpdate: "2 mins ago",
    type: "bot",
    color: "cyan",
  },
  {
    id: 10,
    name: "Discord Bot",
    status: "21/57 executions",
    lastUpdate: "12 mins ago",
    type: "bot",
    color: "cyan",
  },
  {
    id: 11,
    name: "Discord Bot",
    status: "42/57 executions",
    lastUpdate: "12 mins ago",
    type: "bot",
    color: "cyan",
  },
];

export const readmeContent = {
  tags: [
    "Sniper Migration",
    "Photon User",
    "Snipea launches",
    "Bot-driven Trader",
  ],
};

export const releaseDetails = [
  {
    version: "26.3.2",
    description:
      "Before upgrading refer to the migration guide for a complete list of changes.",
    subtitle: "All resolved issues",
    features: [
      {
        highlight: "Authentication & Authorization",
        subtext:
          "Handle user login/logout, refresh tokens, and role-based access control.",
      },
      {
        highlight: "User Management",
        subtext: "Create, update, delete, and retrieve user information.",
      },
      {
        highlight: "Group Management",
        subtext: "Assign users to groups and manage group permissions.",
      },
      {
        highlight: "Custom Realm Setup",
        subtext:
          "Configure realms, clients, and security settings programmatically.",
      },
      {
        highlight: "Social Login Integration",
        subtext: "Enable login via Google, Facebook, GitHub, etc.",
      },
      {
        highlight: "Token Introspection",
        subtext: "Validate and inspect access tokens securely.",
      },
    ],
  },
  {
    version: "26.2.1",
    description:
      "Bug fixes and performance improvements for production environments.",
    subtitle: "Security patches included",
    features: [
      {
        highlight: "Enhanced Security",
        subtext:
          "Fixed critical vulnerabilities in token validation and session management.",
      },
      {
        highlight: "Performance Optimization",
        subtext: "Reduced memory usage by 30% and improved response times.",
      },
      {
        highlight: "Database Migration Tools",
        subtext: "New utilities for seamless database schema updates.",
      },
    ],
  },
  {
    version: "26.1.0",
    description:
      "Major feature release with new admin dashboard and API improvements.",
    subtitle: "Breaking changes - see migration guide",
    features: [
      {
        highlight: "Admin Dashboard v2",
        subtext: "Completely redesigned interface with dark mode support.",
      },
      {
        highlight: "REST API v3",
        subtext:
          "New endpoints for batch operations and improved error handling.",
      },
      {
        highlight: "Multi-tenancy Support",
        subtext: "Support for multiple organizations within a single instance.",
      },
      {
        highlight: "Advanced Logging",
        subtext: "Structured logging with custom log levels and filtering.",
      },
    ],
  },
];

export const sampleData: RowData[] = [
  {
    id: "1",
    name: "Agent Alpha",
    description: "Main processing agent",
    timeAgo: 3600,
    chartnumber: [10, 20, 35, 22, 42, 24, 51],
    runtime: "2.5h",
    executions: 150,
    executionLimit: 200,
    executionChange: 50,
    executionProper: 140,
    executionFailed: 10,
    counts: 1200,
    countsChange: 10,
    memory: "512MB",
    status: "active",
  },
  {
    id: "2",
    name: "Agent Beta",
    description: "Data analysis agent",
    timeAgo: 1800,
    chartnumber: [15, 30, 25, 40, 35, 50, 45],
    runtime: "4.2h",
    executions: 89,
    executionLimit: 150,
    executionChange: 25,
    executionProper: 82,
    executionFailed: 7,
    counts: 850,
    countsChange: 15,
    memory: "1GB",
    status: "pending",
  },
  {
    id: "3",
    name: "Agent Gamma",
    description: "Security monitoring agent",
    timeAgo: 900,
    chartnumber: [5, 12, 18, 8, 22, 16, 30],
    runtime: "1.8h",
    executions: 245,
    executionLimit: 300,
    executionChange: 75,
    executionProper: 230,
    executionFailed: 15,
    counts: 1850,
    countsChange: 22,
    memory: "768MB",
    status: "active",
  },
  {
    id: "4",
    name: "Agent Delta",
    description: "Load balancer agent",
    timeAgo: 7200,
    chartnumber: [8, 14, 20, 12, 28, 18, 35],
    runtime: "6.1h",
    executions: 67,
    executionLimit: 100,
    executionChange: 8,
    executionProper: 45,
    executionFailed: 22,
    counts: 320,
    countsChange: 3,
    memory: "256MB",
    status: "failed",
  },
  {
    id: "5",
    name: "Agent Epsilon",
    description: "Cache optimization agent",
    timeAgo: 450,
    chartnumber: [25, 38, 42, 35, 48, 52, 60],
    runtime: "0.8h",
    executions: 312,
    executionLimit: 400,
    executionChange: 88,
    executionProper: 298,
    executionFailed: 14,
    counts: 2100,
    countsChange: 45,
    memory: "2GB",
    status: "active",
  },
  {
    id: "6",
    name: "Agent Zeta",
    description: "Database sync agent",
    timeAgo: 10800,
    chartnumber: [3, 7, 11, 9, 15, 12, 18],
    runtime: "12.3h",
    executions: 28,
    executionLimit: 50,
    executionChange: 5,
    executionProper: 25,
    executionFailed: 3,
    counts: 180,
    countsChange: 1,
    memory: "128MB",
    status: "inactive",
  },
];

export const API_URL = process.env.NEXT_PUBLIC_API_URL!;
