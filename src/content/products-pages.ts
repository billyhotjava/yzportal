export type ProductSlug = "stack" | "studio" | "analytics" | "wiki";

type ProductDetail = {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  audience: string;
  image: string;
  caption: string;
  icon: string;
  anchor: string;
  features: { title: string; description: string }[];
  collaboration: string;
  examples: { industry: "research" | "manufacturing" | "energy"; title: string; task: string; output: string }[];
  outputs: string[];
  scope: string;
  related: ProductSlug[];
};

export type ProductPagesContent = {
  labels: {
    navigation: string;
    overview: string;
    back: string;
    explore: string;
    audience: string;
    capabilities: string;
    collaboration: string;
    examples: string;
    examplesIntro: string;
    task: string;
    result: string;
    outputs: string;
    scope: string;
    security: string;
    related: string;
    contact: string;
    industries: string;
    engineering: string;
  };
  overview: {
    description: string;
    modulesTitle: string;
    modulesDescription: string;
    architectureTitle: string;
    architectureDescription: string;
    layers: { title: string; detail: string }[];
    supporting: { name: string; description: string }[];
    applicationsTitle: string;
    applicationsDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  products: Record<ProductSlug, ProductDetail>;
};

const zh: ProductPagesContent = {
  "labels": {
    "navigation": "产品栏目导航",
    "overview": "产品概览",
    "back": "返回产品概览",
    "explore": "查看产品详情",
    "audience": "适用团队",
    "capabilities": "核心能力",
    "outputs": "主要产物",
    "scope": "适用范围与集成边界",
    "security": "查看数据与 AI 安全范围",
    "related": "与其他产品协同",
    "contact": "预约产品演示",
    "industries": "查看行业场景",
    "engineering": "了解研发与交付体系",
    "collaboration": "模块如何协作",
    "examples": "行业使用举例",
    "examplesIntro": "以下为典型应用方向，具体实施按数据条件、权限与集成范围确定。",
    "task": "业务任务",
    "result": "预期产物"
  },
  "overview": {
    "modulesTitle": "四个产品入口",
    "modulesDescription": "可按团队任务选择产品，了解功能界面、模块协作与行业应用。",
    "architectureTitle": "数据、AI 与应用的分工",
    "architectureDescription": "图示为产品模块关系，实际部署模块根据项目需求选择与集成。",
    "layers": [
      {
        "title": "建设数据",
        "detail": "Stack 管理接入、模型和资产，Analytics 使用数据集制作分析内容。"
      },
      {
        "title": "分析与知识",
        "detail": "Studio 组织模型和工具，Wiki 维护文档与版本。"
      },
      {
        "title": "行业与交付",
        "detail": "App Stack 承接业务应用，Infra 和 Common 支持部署与能力扩展。"
      }
    ],
    "supporting": [
      {
        "name": "DTS APP STACK",
        "description": "行业应用与领域资产随业务场景组织，连接平台能力和企业实际流程。"
      },
      {
        "name": "DTS INFRA / COMMON",
        "description": "通过部署交付工具和版本化能力包契约，支持模块配置、扩展与维护。"
      }
    ],
    "applicationsTitle": "从行业任务确定产品组合",
    "applicationsDescription": "覆盖项目与经费、生产与质量、设备与运营等场景，按业务任务确定数据、权限与实施范围。",
    "contactTitle": "产品咨询",
    "contactDescription": "我们将根据您的数据来源与业务需求，确定适用产品与演示范围。",
    "description": "DTS 产品体系由数据平台、AI 分析、BI 与知识空间组成，支持数据团队开展数据资产建设，支持业务团队进行知识检索、指标分析与看板制作。"
  },
  "products": {
    "stack": {
      "name": "DTS STACK",
      "title": "大数据平台",
      "subtitle": "接入数据、建设模型、管理资产",
      "description": "接入数据库、API 和文件，设计数仓模型，管理标准、质量与数据资产。为分析看板和业务系统准备数据集与服务配置。",
      "audience": "数据工程师、数据架构师、治理人员与平台管理员",
      "image": "data-platform",
      "caption": "数据建设工作空间与数据消费方向示意",
      "icon": "database",
      "anchor": "dts-stack",
      "features": [
        {
          "title": "接入与开发",
          "description": "来源、接入任务和模型定义。"
        },
        {
          "title": "治理与资产",
          "description": "标准、质量规则、血缘和负责人。"
        },
        {
          "title": "数据消费",
          "description": "指标、BI 数据集和 API 配置。"
        }
      ],
      "outputs": [
        "数据来源与模型定义",
        "标准、质量规则与资产目录",
        "指标、分析数据集与服务配置"
      ],
      "scope": "资产授权、密级检查、部门级行过滤与数据 API 访问约束适用于受治理入口及已配置服务，需配合相应安全字段与策略使用。自由 SQL、Agent 委托访问及跨模块授权按项目集成范围另行确认。",
      "related": [
        "analytics",
        "studio",
        "wiki"
      ],
      "collaboration": "数据源进入建设流程；模型与治理规则形成资产；指标、BI 和数据 API 使用这些定义。",
      "examples": [
        {
          "industry": "research",
          "title": "项目与经费归集",
          "task": "对齐项目、部门与经费记录的业务字段。",
          "output": "项目模型与指标口径。"
        },
        {
          "industry": "manufacturing",
          "title": "生产与质量数据整理",
          "task": "关联批次、工序和质检记录。",
          "output": "资产目录、质量规则与血缘。"
        },
        {
          "industry": "energy",
          "title": "设备与运行数据汇集",
          "task": "统一设备台账和运行记录的定义。",
          "output": "设备模型与运营数据集。"
        }
      ]
    },
    "studio": {
      "name": "DTS STUDIO",
      "title": "AI 分析与编排",
      "subtitle": "从业务问题形成分析思路与查询草稿",
      "description": "基于业务定义、知识检索与已配置的分析工具，由大模型辅助完成分析。回答可关联所用能力包版本；已接入的业务动作经用户确认后生成草稿。",
      "audience": "业务分析人员、AI 应用团队与业务系统集成人员",
      "image": "ai-studio",
      "caption": "AI 对话分析、工具协同与来源关联示意",
      "icon": "bot",
      "anchor": "agent",
      "features": [
        {
          "title": "问题与语义",
          "description": "结合指标定义理解分析目标。"
        },
        {
          "title": "知识与工具",
          "description": "使用已配置的检索和分析工具。"
        },
        {
          "title": "回答与动作",
          "description": "保留版本依据，核对选定动作草稿。"
        }
      ],
      "outputs": [
        "分析思路与查询草稿",
        "回答与能力包版本关联",
        "已接入业务动作的确认与草稿记录"
      ],
      "scope": "动作约束与版本追踪适用于已接入的调用路径。可信身份传递、逐次取数与知识检索授权、模型外发管控及通用工具审计目前处于集成与验证阶段，具体以项目验收结果为准。",
      "related": [
        "stack",
        "analytics",
        "wiki"
      ],
      "collaboration": "问题进入分析流程；模型使用配置的知识和工具；回答与版本信息供团队核对。",
      "examples": [
        {
          "industry": "research",
          "title": "项目经费问数",
          "task": "提出经费问题，核对相关指标定义。",
          "output": "分析思路与查询草稿。"
        },
        {
          "industry": "manufacturing",
          "title": "质量问题分析准备",
          "task": "检索质量说明和数据字典，列出待核对字段。",
          "output": "问题拆解与数据核对清单。"
        },
        {
          "industry": "energy",
          "title": "运行指标解读",
          "task": "查阅指标口径，组织设备运行数据的分析思路。",
          "output": "分析草稿及所用依据。"
        }
      ]
    },
    "analytics": {
      "name": "DTS ANALYTICS",
      "title": "指标与 BI 分析",
      "subtitle": "选择指标，比较变化，查看明细",
      "description": "选择数据集、指标、维度和筛选条件，制作分析卡片、看板和驾驶舱。用于核对口径、比较业务变化和查看明细。",
      "audience": "业务分析师、经营管理人员与可视化内容维护人员",
      "image": "data-analytics",
      "caption": "指标卡、趋势、分布与业务明细示意，数值均为演示数据",
      "icon": "chart",
      "anchor": "analytics",
      "features": [
        {
          "title": "确认口径",
          "description": "核对数据集、指标与时间范围。"
        },
        {
          "title": "自助探索",
          "description": "选择维度、筛选和展示方式。"
        },
        {
          "title": "制作看板",
          "description": "组织卡片、图表与业务明细。"
        }
      ],
      "outputs": [
        "按业务口径组织的分析卡片",
        "可视化看板与驾驶舱",
        "支持业务讨论的筛选和明细视图"
      ],
      "scope": "分析范围由数据集、入口权限与共享配置决定。查看分析内容不等同于获得源数据访问权限；Agent 查询与细粒度授权按实际执行路径确认。",
      "related": [
        "stack",
        "studio",
        "wiki"
      ],
      "collaboration": "从可用数据集选择指标和维度；用图表与明细检查结果；将分析卡片放入看板。",
      "examples": [
        {
          "industry": "research",
          "title": "项目进度与经费看板",
          "task": "按部门比较项目进展和经费执行。",
          "output": "项目总览与明细视图。"
        },
        {
          "industry": "manufacturing",
          "title": "质量统计分析",
          "task": "按产品或工序查看质检统计。",
          "output": "质量趋势、分布与明细。"
        },
        {
          "industry": "energy",
          "title": "设备运营指标看板",
          "task": "按设备和组织查看运行数据。",
          "output": "运营指标看板。"
        }
      ]
    },
    "wiki": {
      "name": "DTS WIKI",
      "title": "企业知识空间",
      "subtitle": "按团队管理文档，按版本追踪变更",
      "description": "用空间和目录整理业务与技术资料。支持 Markdown、全文检索、页面版本和 Git 文档同步。",
      "audience": "业务与技术团队、项目成员及文档维护人员",
      "image": "knowledge-space",
      "caption": "知识目录、文档阅读、搜索与版本记录示意",
      "icon": "book",
      "anchor": "wiki",
      "features": [
        {
          "title": "组织资料",
          "description": "按团队、产品或项目建立目录。"
        },
        {
          "title": "维护版本",
          "description": "编辑 Markdown，查看历史变更。"
        },
        {
          "title": "查找知识",
          "description": "全文检索并通过页面链接共享上下文。"
        }
      ],
      "outputs": [
        "结构清晰的团队知识空间",
        "可检索的业务与技术文档",
        "页面版本与资料维护记录"
      ],
      "scope": "空间访问控制适用于文档应用入口。Agent 检索授权及模型可使用的文档范围需单独集成与验证；Git 同步页面与原生页面分别按各自方式维护。",
      "related": [
        "studio",
        "stack",
        "analytics"
      ],
      "collaboration": "原生页面与 Git 文档按各自方式维护；空间和目录组织内容；搜索与版本记录帮助查找和复核。",
      "examples": [
        {
          "industry": "research",
          "title": "科研项目资料库",
          "task": "整理立项说明、研究记录与管理文档。",
          "output": "项目知识目录。"
        },
        {
          "industry": "manufacturing",
          "title": "工艺与质量文档维护",
          "task": "维护工艺说明和质量标准，核对版本变更。",
          "output": "版本化操作文档。"
        },
        {
          "industry": "energy",
          "title": "运行与检修知识管理",
          "task": "集中整理运行规程和检修说明。",
          "output": "知识目录与搜索入口。"
        }
      ]
    }
  }
};

const en: ProductPagesContent = {
  "labels": {
    "navigation": "Product navigation",
    "overview": "Overview",
    "back": "Back to product overview",
    "explore": "Explore this product",
    "audience": "For your team",
    "capabilities": "Core capabilities",
    "outputs": "Key Outputs",
    "scope": "Scope and integration boundaries",
    "security": "Explore data and AI security scope",
    "related": "Work with other products",
    "contact": "Request a demo",
    "industries": "Explore industry scenarios",
    "engineering": "Explore engineering and delivery",
    "collaboration": "How the Modules Work Together",
    "examples": "Industry Use Examples",
    "examplesIntro": "Typical application directions. Implementation is defined by data conditions, permissions and integration scope.",
    "task": "Task",
    "result": "Expected Output"
  },
  "overview": {
    "modulesTitle": "Four Product Entry Points",
    "modulesDescription": "Select products by team task and review functional illustrations, module relationships and industry applications.",
    "architectureTitle": "Roles for Data, AI and Applications",
    "architectureDescription": "The diagram shows product module relationships. Deployed modules are selected and integrated according to project requirements.",
    "layers": [
      {
        "title": "Develop data",
        "detail": "Stack manages sources, models and assets. Analytics uses datasets to create analytical content."
      },
      {
        "title": "Analyze and find knowledge",
        "detail": "Studio organizes models and tools. Wiki maintains documents and versions."
      },
      {
        "title": "Apply and deliver",
        "detail": "App Stack supports business applications. Infra and Common support deployment and capability extensions."
      }
    ],
    "supporting": [
      {
        "name": "DTS APP STACK",
        "description": "Industry applications and domain assets connect platform capabilities with business workflows."
      },
      {
        "name": "DTS INFRA / COMMON",
        "description": "Deployment tooling and versioned capability contracts support configuration, extension and maintenance."
      }
    ],
    "applicationsTitle": "Choose Products Around an Industry Task",
    "applicationsDescription": "Covers projects and funding, production and quality, and equipment and operations. Data, permissions and implementation scope are defined by the business task.",
    "contactTitle": "Product Consultation",
    "contactDescription": "We will identify suitable products and a demonstration scope based on your data sources and business requirements.",
    "description": "The DTS product suite comprises a data platform, AI analysis, BI and a knowledge workspace, supporting data teams in building data assets and business teams in knowledge retrieval, metric analysis and dashboard creation."
  },
  "products": {
    "stack": {
      "name": "DTS STACK",
      "title": "Data Platform",
      "subtitle": "Connect sources, develop models and manage assets",
      "description": "Ingest databases, APIs and files. Design warehouse models and manage standards, quality and assets. Prepare datasets and service configuration for BI and business applications.",
      "audience": "Data engineers, architects, stewards and platform administrators",
      "image": "data-platform",
      "caption": "An illustrative data development workspace and its downstream uses",
      "icon": "database",
      "anchor": "dts-stack",
      "features": [
        {
          "title": "Ingest and develop",
          "description": "Sources, ingestion tasks and model definitions."
        },
        {
          "title": "Govern and understand",
          "description": "Standards, quality rules, lineage and ownership."
        },
        {
          "title": "Use the data",
          "description": "Metrics, BI datasets and API configuration."
        }
      ],
      "outputs": [
        "Source inventories and model definitions",
        "Standards, quality rules and asset catalogs",
        "Metrics, analytical datasets and service configuration"
      ],
      "scope": "Asset authorization, classification checks, department row filters and API controls apply to the relevant governed entry points and configured services, relying on security fields and policies. Arbitrary SQL, agent delegation and cross-module authorization are confirmed according to the project integration scope.",
      "related": [
        "analytics",
        "studio",
        "wiki"
      ],
      "collaboration": "Sources enter data development. Models and governance rules define assets. Metrics, BI and data APIs use those definitions.",
      "examples": [
        {
          "industry": "research",
          "title": "Project and funding data",
          "task": "Align business fields across projects, departments and funding records.",
          "output": "Project models and metric definitions."
        },
        {
          "industry": "manufacturing",
          "title": "Production and quality data",
          "task": "Relate batch, process and inspection records.",
          "output": "Asset catalogs, quality rules and lineage."
        },
        {
          "industry": "energy",
          "title": "Equipment and operating data",
          "task": "Align definitions across equipment registers and operating records.",
          "output": "Equipment models and operational datasets."
        }
      ]
    },
    "studio": {
      "name": "DTS STUDIO",
      "title": "AI Analysis & Orchestration",
      "subtitle": "Turn business questions into analysis and query drafts",
      "description": "Large language models assist analysis using business definitions, knowledge retrieval and configured analytical tools. Answers can reference the capability pack versions used; integrated business actions create drafts after user confirmation.",
      "audience": "Business analysts, AI application teams and business system integrators",
      "image": "ai-studio",
      "caption": "An illustration of conversational analysis, tool collaboration and source association",
      "icon": "bot",
      "anchor": "agent",
      "features": [
        {
          "title": "Questions and definitions",
          "description": "Use metric definitions to understand the analytical goal."
        },
        {
          "title": "Knowledge and tools",
          "description": "Use configured retrieval and analytical tools."
        },
        {
          "title": "Answers and actions",
          "description": "Retain version context and review selected action drafts."
        }
      ],
      "outputs": [
        "Analytical approaches and query drafts",
        "Answers associated with capability pack versions",
        "Confirmation and draft records for integrated actions"
      ],
      "scope": "Action controls and version traceability apply to integrated call paths. Trusted identity propagation, per-call data and retrieval authorization, outbound model content controls and general tool auditing are in integration and validation; final scope is subject to project acceptance.",
      "related": [
        "stack",
        "analytics",
        "wiki"
      ],
      "collaboration": "A question enters analysis. Models use configured knowledge and tools. Teams review the answer and its version information.",
      "examples": [
        {
          "industry": "research",
          "title": "Project funding questions",
          "task": "Ask a funding question and check the relevant metric definitions.",
          "output": "An analytical approach and query draft."
        },
        {
          "industry": "manufacturing",
          "title": "Prepare a quality investigation",
          "task": "Find quality guidance and data definitions; identify fields to check.",
          "output": "An issue breakdown and data checklist."
        },
        {
          "industry": "energy",
          "title": "Interpret operating metrics",
          "task": "Read metric definitions and outline an equipment data analysis.",
          "output": "An analysis draft and its supporting context."
        }
      ]
    },
    "analytics": {
      "name": "DTS ANALYTICS",
      "title": "Metrics & BI Analysis",
      "subtitle": "Choose metrics, compare changes and inspect details",
      "description": "Choose datasets, metrics, dimensions and filters to build analytical cards, dashboards and business cockpits. Check definitions, compare changes and inspect details.",
      "audience": "Business analysts, managers and visualization maintainers",
      "image": "data-analytics",
      "caption": "Illustrative metric cards, trends, distributions and detail views using demo data",
      "icon": "chart",
      "anchor": "analytics",
      "features": [
        {
          "title": "Check definitions",
          "description": "Confirm the dataset, metrics and time range."
        },
        {
          "title": "Explore data",
          "description": "Choose dimensions, filters and visualizations."
        },
        {
          "title": "Build dashboards",
          "description": "Arrange cards, charts and business details."
        }
      ],
      "outputs": [
        "Analytical cards with business definitions",
        "Dashboards and business cockpits",
        "Filters and detail views for business discussion"
      ],
      "scope": "Available analysis depends on datasets, entry-point permissions and sharing configuration. Access to analytical content does not grant access to source data. Agent queries and granular authorization are confirmed according to the actual execution path.",
      "related": [
        "stack",
        "studio",
        "wiki"
      ],
      "collaboration": "Select metrics and dimensions from an available dataset. Inspect charts and details. Place analytical cards on a dashboard.",
      "examples": [
        {
          "industry": "research",
          "title": "Project and funding dashboard",
          "task": "Compare progress and funding execution by department.",
          "output": "A project overview and detail views."
        },
        {
          "industry": "manufacturing",
          "title": "Quality statistics",
          "task": "Inspect quality statistics by product or process.",
          "output": "Quality trends, distributions and details."
        },
        {
          "industry": "energy",
          "title": "Equipment operating dashboard",
          "task": "View operating data by equipment and organizational unit.",
          "output": "An operational metrics dashboard."
        }
      ]
    },
    "wiki": {
      "name": "DTS WIKI",
      "title": "Enterprise Knowledge Workspace",
      "subtitle": "Organize team documents and trace revisions",
      "description": "Use spaces and page trees for business and technical material. Work with Markdown, full-text search, page versions and Git document synchronization.",
      "audience": "Business and technical teams, project members and document maintainers",
      "image": "knowledge-space",
      "caption": "An illustration of the page tree, reading, search and document versions",
      "icon": "book",
      "anchor": "wiki",
      "features": [
        {
          "title": "Organize material",
          "description": "Create page trees for a team, product or project."
        },
        {
          "title": "Maintain versions",
          "description": "Edit Markdown and inspect historical changes."
        },
        {
          "title": "Find knowledge",
          "description": "Search content and share context through page links."
        }
      ],
      "outputs": [
        "Structured team knowledge spaces",
        "Searchable business and technical documentation",
        "Page versions and maintenance records"
      ],
      "scope": "Knowledge application access controls apply to the relevant document entry points. Agent retrieval authorization and the document scope available to models require separate integration and validation. Git-synchronized and native pages are maintained through their respective workflows.",
      "related": [
        "studio",
        "stack",
        "analytics"
      ],
      "collaboration": "Native pages and Git documents retain their own editing workflows. Spaces organize content. Search and version history support retrieval and review.",
      "examples": [
        {
          "industry": "research",
          "title": "Research project library",
          "task": "Organize project proposals, research records and management documents.",
          "output": "A project knowledge directory."
        },
        {
          "industry": "manufacturing",
          "title": "Process and quality documentation",
          "task": "Maintain process guidance and quality standards; review revisions.",
          "output": "Versioned operating documentation."
        },
        {
          "industry": "energy",
          "title": "Operations and maintenance knowledge",
          "task": "Collect operating procedures and maintenance guidance.",
          "output": "A searchable knowledge directory."
        }
      ]
    }
  }
};

export const productSlugs: ProductSlug[] = ["stack", "studio", "analytics", "wiki"];

export function getProductPagesContent(locale: string): ProductPagesContent {
  return locale === "en" ? en : zh;
}
