/**
 * Padma — Portfolio Content & Structured Data
 * ------------------------------------------------------------
 * Edit this file to update contact details, bio, case studies,
 * experience highlights, skills, certifications, or field notes.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Padma",
    role: "ETL & Data Integration Engineer",
    location: "Bengaluru, India",
    availability: "Open to ETL, Data Integration & SQL Engineering roles",
    githubUrl: "https://github.com/padmaSpace",
    githubHandle: "@padmaSpace",
    // Add your email & LinkedIn URL below whenever you're ready:
    email: "",
    linkedinUrl: "",
    education: null // e.g. { degree: "B.E. / B.Tech", institution: "...", period: "..." }
  },

  caseStudies: [
    {
      id: "bcbsnc-alteryx",
      index: "01",
      client: "BCBSNC · NTT DATA Inc.",
      period: "01/2026 – Present",
      title: "Multi-Source Workflow Automation & Reporting Pipeline",
      shortSummary:
        "Automated recurring manual data preparation in Alteryx Designer, consolidating database tables and external files into validated reporting datasets.",
      image: "assets/case-alteryx.jpg",
      imageAlt:
        "Editorial technical illustration of multi-source data streams converging through filtration stages into a consolidated reporting table",
      tags: ["Alteryx Designer", "DbVisualizer", "SQL", "Data Validation"],
      context:
        "Business reporting teams relied on repetitive manual extracts from enterprise databases and external flat files, creating reconciliation overhead and risking inconsistent downstream figures.",
      pipeline: [
        { step: "01 · Extract", label: "Enterprise DBs & External Files" },
        { step: "02 · Cleanse", label: "Alteryx Filter & Standardization" },
        { step: "03 · Merge", label: "Multi-Source Consolidation" },
        { step: "04 · Validate", label: "Quality Checks & Exception Logs" }
      ],
      contributions: [
        "Engineered repeatable Alteryx Designer workflows that eliminated manual spreadsheet preparation across recurring reporting cycles.",
        "Extracted and unified records from relational databases alongside external business files into single consolidated datasets.",
        "Built structured data cleansing, filtering, and transformation layers with explicit quality gates and exception-handling paths.",
        "Executed ad-hoc and verification SQL queries in DbVisualizer to audit record counts and edge-case anomalies.",
        "Authored clear workflow documentation and process runbooks to streamline handoffs and long-term maintenance."
      ]
    },
    {
      id: "avmed-sql-etl",
      index: "02",
      client: "AvMed · NTT DATA Inc.",
      period: "02/2023 – 12/2025",
      title: "End-to-End ETL Orchestration & SQL Performance Tuning",
      shortSummary:
        "Optimized production SQL workloads, stored procedures, and Automic-scheduled ETL jobs while maintaining audit-ready documentation and access governance.",
      image: "assets/case-sql-tuning.jpg",
      imageAlt:
        "Editorial technical illustration of precision concentric scheduling rings intersecting relational tables and index bars",
      tags: ["SQL Optimization", "Automic Automation", "SSIS", "Governance"],
      context:
        "Healthcare operations depended on timely authorizations, referrals, and reporting across multiple environments where slow-running queries or stalled ETL jobs directly impacted downstream users.",
      pipeline: [
        { step: "01 · Schedule", label: "Automic Job Orchestration" },
        { step: "02 · Transform", label: "Stored Procs, Views & ETL" },
        { step: "03 · Tune", label: "Execution Plans & Index Audits" },
        { step: "04 · Govern", label: "Validation & Access Compliance" }
      ],
      contributions: [
        "Designed and optimized complex SQL queries, stored procedures, views, and reporting workflows across non-prod and production environments.",
        "Partnered with ETL teams to develop, schedule, and monitor end-to-end automated data workflows from source ingestion to production loads.",
        "Diagnosed bottleneck queries and slow batch jobs by analyzing execution plans, restructuring joins, and refining database indexes.",
        "Served as primary point of contact for authorization, referral, and application data incidents across daily and weekend production support.",
        "Managed database and SharePoint access controls in line with security governance policies and contributed to P2 planning, execution, and monitoring."
      ]
    },
    {
      id: "owens-minor-ops",
      index: "03",
      client: "Owens and Minor · NTT DATA Inc.",
      period: "07/2022 – 02/2023",
      title: "High-Critical Path Monitoring & Month-End Consolidation",
      shortSummary:
        "Safeguarded daily and Tuesday HCPT operational windows, month-end financial database closing, customer portal reliability, and post-patch validation.",
      image: "assets/case-monthend.jpg",
      imageAlt:
        "Editorial technical illustration of interlocking architectural blocks aligned along a measured operational horizon",
      tags: ["HCPT Monitoring", "Month-End Close", "Patch Validation", "SQL"],
      context:
        "Enterprise healthcare supply-chain systems required strict SLA adherence during High-Critical Path Task (HCPT) windows, financial month-end closes, and scheduled quality/production patching cycles.",
      pipeline: [
        { step: "01 · Monitor", label: "Daily & Tuesday HCPT Windows" },
        { step: "02 · Consolidate", label: "Month-End DB Reconciliation" },
        { step: "03 · Patch", label: "QA & Production Release Checks" },
        { step: "04 · Verify", label: "Portal & Financial Completeness" }
      ],
      contributions: [
        "Monitored daily and Tuesday High-Critical Path Tasks (HCPT), resolving batch exceptions swiftly to protect critical SLA schedules.",
        "Managed month-end database activities including data consolidation, financial and operational reporting, and completeness verification checks.",
        "Supported and optimized Customer Portal workflows to keep end-user operations uninterrupted.",
        "Participated in quality and production patching cycles, running post-patch validation tests to guarantee stability and baseline performance."
      ]
    }
  ],

  skills: [
    {
      name: "Alteryx Designer",
      category: "etl",
      categoryLabel: "ETL & Automation",
      description:
        "Automated multi-source data extraction, cleansing, filtering, joining, exception routing, and repeatable consolidated reporting workflows."
    },
    {
      name: "Automic Automation",
      category: "etl",
      categoryLabel: "ETL & Automation",
      description:
        "Enterprise workload scheduling, dependency orchestration, job monitoring, and rapid production incident recovery."
    },
    {
      name: "SSIS & End-to-End ETL",
      category: "etl",
      categoryLabel: "ETL & Automation",
      description:
        "Extraction, transformation, and loading pipelines moving structured enterprise data cleanly into production and reporting stores."
    },
    {
      name: "SQL Development & Tuning",
      category: "data",
      categoryLabel: "Databases & BI",
      description:
        "Complex analytical queries, stored procedures, views, execution-plan inspection, and index optimization across environments."
    },
    {
      name: "DbVisualizer",
      category: "data",
      categoryLabel: "Databases & BI",
      description:
        "Cross-database inspection, record-level verification, query execution, and data reconciliation during development and support."
    },
    {
      name: "Power BI & Enterprise Reporting",
      category: "data",
      categoryLabel: "Databases & BI",
      description:
        "Preparing clean, consolidated, audit-ready reporting datasets designed for clear downstream business intelligence."
    },
    {
      name: "Production Support & HCPT",
      category: "ops",
      categoryLabel: "Operations & Governance",
      description:
        "Daily, Tuesday HCPT, and weekend production monitoring, month-end database closing, and post-patch system validation."
    },
    {
      name: "Data Governance & PMO",
      category: "ops",
      categoryLabel: "Operations & Governance",
      description:
        "Database and SharePoint access control compliance, audit-ready workflow documentation, and P2 delivery coordination."
    }
  ],

  fieldNotes: [
    {
      id: "note-alteryx-exceptions",
      date: "Practice Note · 01",
      readTime: "3 min read",
      topic: "Alteryx & Data Quality",
      title: "Designing Exception-First Alteryx Workflows for Consolidated Reporting",
      excerpt:
        "Why treating rejected rows as first-class outputs turns fragile reporting scripts into trustworthy, self-documenting pipelines.",
      body: [
        "When consolidating data from relational databases and external business files, the most dangerous failure mode is not a crashed workflow—it is a workflow that succeeds silently while dropping malformed rows.",
        "In Alteryx Designer, separating validation rules from transformation logic keeps pipelines readable and easy to maintain. Every merge starts with explicit schema checks, null-key guards, and duplicate detection that split suspect records into a dedicated exception output rather than discarding them.",
        "Pairing each container with plain-language annotations and a short runbook ensures that any analyst picking up the workflow six months later understands both the business rule and how to investigate an exception file."
      ],
      snippet: `-- Quick reconciliation check in DbVisualizer after a consolidated load\nSELECT\n  source_system,\n  COUNT(*) AS loaded_rows,\n  SUM(CASE WHEN primary_key IS NULL THEN 1 ELSE 0 END) AS missing_keys\nFROM reporting.consolidated_snapshot\nWHERE batch_date = CURRENT_DATE\nGROUP BY source_system;`
    },
    {
      id: "note-sql-plans",
      date: "Practice Note · 02",
      readTime: "4 min read",
      topic: "SQL Performance",
      title: "Reading SQL Execution Plans Before Touching an Index",
      excerpt:
        "A calm checklist for diagnosing slow scheduled jobs—starting with predicates, row estimates, and join order before adding storage overhead.",
      body: [
        "Slow production jobs often tempt quick fixes, yet adding an index blindly can slow down nightly batch inserts while barely helping the actual bottleneck.",
        "Before altering schema objects, inspect the actual execution plan: look for full table scans caused by non-sargable functions on filtered columns, implicit data-type conversions across joins, or stale statistics skewing cardinality estimates.",
        "Often, rewriting a predicate, materializing an intermediate filtered set cleanly inside a stored procedure, or aligning a composite index with the query's filter-then-join order resolves latency without disrupting neighboring workloads."
      ],
      snippet: `-- Avoid wrapping indexed date columns in functions:\n-- Slower:  WHERE YEAR(effective_date) = 2026\n-- Faster (index-friendly range predicate):\nWHERE effective_date >= '2026-01-01'\n  AND effective_date <  '2027-01-01';`
    },
    {
      id: "note-monthend-close",
      date: "Practice Note · 03",
      readTime: "3 min read",
      topic: "Production Operations",
      title: "Calm Month-End Closing & Post-Patch Validation Checklists",
      excerpt:
        "How repeatable pre-flight checks, HCPT tracking, and post-patch smoke queries keep critical enterprise windows predictable.",
      body: [
        "High-Critical Path Tasks (HCPT), month-end financial consolidations, and production patching share one trait: predictability beats heroics every time.",
        "Before a critical window opens, confirm upstream job dependencies in Automic, verify database access permissions are clean and compliant, and snapshot baseline row counts for key operational tables.",
        "Once patches or month-end loads complete, run a concise verification suite—checking job completion timestamps, record completeness, and portal query responsiveness—and record sign-off notes so audit trails stay effortless."
      ],
      snippet: `-- Post-patch / month-end completeness sanity check\nSELECT\n  job_name,\n  run_status,\n  completed_at\nFROM ops.batch_audit_log\nWHERE window_type IN ('HCPT', 'MONTH_END')\n  AND run_date = CURRENT_DATE\nORDER BY completed_at DESC;`
    }
  ]
};
