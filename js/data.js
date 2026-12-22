/**
 * Padma — Portfolio Content & Structured Data
 * ------------------------------------------------------------
 * Grounded directly in Padma's real resume experience at NTT DATA Inc.
 * Edit this file to add email, LinkedIn, education, or update projects/skills.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Padmapriya",
    role: "Information Technology Analyst",
    location: "Bengaluru, India",
    availability: "Open to SQL, ETL, Alteryx & Production Support roles",
    email: "padmapriya.analyst@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/padmapriya-vasudevan-368ab4450",
    githubUrl: "https://github.com/padmaSpace",
    githubHandle: "@padmaSpace",
    resumeUrl: "assets/Padmapriya_Resume.pdf",
    education: null
  },

  caseStudies: [
    {
      id: "bcbsnc-alteryx",
      index: "01",
      client: "BCBSNC · NTT DATA Inc.",
      period: "01/2026 – Present",
      title: "Alteryx Workflow Automation & Reporting Support",
      shortSummary:
        "Built automated workflows in Alteryx Designer to reduce manual data work, merging database extracts and external files into validated reporting datasets.",
      image: "assets/case-alteryx.jpg",
      imageAlt:
        "Editorial illustration showing multiple data sources passing through cleansing steps into a single reporting table",
      tags: ["Alteryx Designer", "DbVisualizer", "SQL", "Data Validation"],
      context:
        "Recurring business reports required pulling data from databases and external files manually. The goal was to automate these steps in Alteryx Designer, clean and combine the data reliably, and check data accuracy before reporting.",
      pipeline: [
        { step: "Step 01", label: "Extract from DBs & External Files" },
        { step: "Step 02", label: "Cleanse, Filter & Transform" },
        { step: "Step 03", label: "Merge into Consolidated Data" },
        { step: "Step 04", label: "Quality Checks & SQL Review" }
      ],
      contributions: [
        "Developed automated workflows in Alteryx Designer to reduce repetitive manual data processing.",
        "Extracted data from databases and external files to support regular business reporting.",
        "Cleaned, filtered, and transformed records using Alteryx tools.",
        "Combined data from multiple sources to create consolidated datasets.",
        "Checked data accuracy using quality checks and exception handling, and verified database records with SQL queries in DbVisualizer.",
        "Documented workflow logic and process steps for maintenance and team handovers."
      ]
    },
    {
      id: "avmed-sql-etl",
      index: "02",
      client: "AvMed · NTT DATA Inc.",
      period: "02/2023 – 12/2025",
      title: "SQL Development, ETL Job Monitoring & Production Support",
      shortSummary:
        "Wrote and tuned SQL queries, stored procedures, and views, monitored automated ETL jobs with Automic, and supported daily and weekend production operations.",
      image: "assets/case-sql-tuning.jpg",
      imageAlt:
        "Editorial illustration representing scheduled batch jobs and structured database tables",
      tags: ["SQL", "Automic", "ETL", "Production Support"],
      context:
        "Supported day-to-day database workloads, scheduled ETL jobs, and user requests across multiple environments—helping keep authorizations, referrals, and reporting running smoothly with minimal disruption.",
      pipeline: [
        { step: "Step 01", label: "Monitor Automated ETL Jobs" },
        { step: "Step 02", label: "Write & Tune SQL / Stored Procs" },
        { step: "Step 03", label: "Resolve User & Batch Issues" },
        { step: "Step 04", label: "Document & Manage Access" }
      ],
      contributions: [
        "Wrote and optimized SQL queries, stored procedures, views, and reporting workflows across multiple environments.",
        "Worked alongside ETL teams to build and monitor end-to-end automated data job workflows.",
        "Served as a primary point of contact for users facing authorization, referral, or application-related issues.",
        "Performed daily and weekend job monitoring, validation checks, and production troubleshooting.",
        "Investigated slow-running queries and jobs by checking execution plans and improving indexes and query structure.",
        "Maintained technical documentation, managed database and SharePoint access permissions, and supported P2 project planning and tracking."
      ]
    },
    {
      id: "owens-minor-ops",
      index: "03",
      client: "Owens and Minor · NTT DATA Inc.",
      period: "07/2022 – 02/2023",
      title: "HCPT Monitoring, Month-End DB Activities & Patching",
      shortSummary:
        "Supported Customer Portal operations, monitored daily and Tuesday High-Critical Path Tasks (HCPT), handled month-end database closing checks, and validated patches.",
      image: "assets/case-monthend.jpg",
      imageAlt:
        "Editorial illustration of structured blocks representing steady operational milestones and month-end closing",
      tags: ["HCPT Monitoring", "Month-End Close", "Patching", "Customer Portal"],
      context:
        "Focused on operational stability—keeping critical scheduled tasks on time, verifying financial and operational data at month-end close, supporting portal users, and validating environments after patching.",
      pipeline: [
        { step: "Step 01", label: "Daily & Tuesday HCPT Checks" },
        { step: "Step 02", label: "Month-End DB Consolidation" },
        { step: "Step 03", label: "QA & Production Patching" },
        { step: "Step 04", label: "Post-Patch & Portal Checks" }
      ],
      contributions: [
        "Trained on and supported the Customer Portal, troubleshooting user issues and helping keep portal workflows running smoothly.",
        "Monitored daily and Tuesday High-Critical Path Tasks (HCPT) to make sure critical jobs finished on schedule.",
        "Handled month-end database tasks including data consolidation, reporting, and system checks for accurate month-end closing.",
        "Assisted with quality and production patching, testing and validating systems afterward to confirm stability."
      ]
    }
  ],

  skills: [
    {
      name: "SQL",
      category: "data",
      categoryLabel: "Databases & Reporting",
      description:
        "Writing queries, stored procedures, and views; analyzing execution plans and tuning indexes to fix slow queries and jobs."
    },
    {
      name: "Alteryx Designer",
      category: "etl",
      categoryLabel: "ETL & Automation",
      description:
        "Creating automated workflows to extract, clean, filter, transform, merge, and validate data from databases and external files."
    },
    {
      name: "Automic Automation",
      category: "etl",
      categoryLabel: "ETL & Automation",
      description:
        "Job scheduling, workflow monitoring, and troubleshooting automated batch processes across daily and weekend runs."
    },
    {
      name: "ETL & SSIS",
      category: "etl",
      categoryLabel: "ETL & Automation",
      description:
        "Hands-on work with data extraction, transformation, and loading processes from multiple sources into production and reporting systems."
    },
    {
      name: "DbVisualizer",
      category: "data",
      categoryLabel: "Databases & Reporting",
      description:
        "Executing SQL queries, inspecting tables, analyzing database records, and checking data accuracy during support and reporting."
    },
    {
      name: "Power BI",
      category: "data",
      categoryLabel: "Databases & Reporting",
      description:
        "Supporting enterprise reporting needs with clean, consolidated datasets and reporting familiarity."
    },
    {
      name: "Production Support & HCPT",
      category: "ops",
      categoryLabel: "Support & Process",
      description:
        "Daily and weekend job monitoring, High-Critical Path Tasks (HCPT), month-end database activities, and post-patch validation."
    },
    {
      name: "Documentation, Access & PMO",
      category: "ops",
      categoryLabel: "Support & Process",
      description:
        "Maintaining workflow documentation, managing database and SharePoint access permissions, and participating in P2 project tracking."
    }
  ],

  fieldNotes: [
    {
      id: "note-alteryx-exceptions",
      date: "Work Note · 01",
      readTime: "2 min read",
      topic: "Alteryx Designer",
      title: "Turning Manual Reporting Steps into Repeatable Alteryx Workflows",
      excerpt:
        "Practical habits for pulling database tables and external files together, checking missing values, and documenting workflow steps clearly.",
      body: [
        "Many business reports start out as manual steps—exporting a table from a database, combining it with an external spreadsheet, filtering out invalid rows, and formatting the output every week or month.",
        "When moving that process into Alteryx Designer, I keep the flow easy to follow: extract each source clearly, apply cleansing and filter rules early, merge the datasets, and add straightforward quality checks to catch missing or unexpected records.",
        "I also verify final record counts with SQL in DbVisualizer and write down the logic step by step so anyone supporting the workflow later can maintain it easily."
      ],
      snippet: `-- Checking record counts and missing keys in DbVisualizer\nSELECT\n  source_name,\n  COUNT(*) AS total_records,\n  SUM(CASE WHEN record_id IS NULL THEN 1 ELSE 0 END) AS missing_ids\nFROM reporting_consolidated\nWHERE load_date = CURRENT_DATE\nGROUP BY source_name;`
    },
    {
      id: "note-sql-plans",
      date: "Work Note · 02",
      readTime: "2 min read",
      topic: "SQL & Job Monitoring",
      title: "Checking Slow Queries and Batch Jobs in Production",
      excerpt:
        "How reviewing execution plans, simplifying joins, and verifying indexes helps keep scheduled jobs finishing on time.",
      body: [
        "When a scheduled ETL job or report query starts running slower than usual, the first step is checking where the time is actually being spent rather than guessing.",
        "By inspecting the SQL execution plan, reviewing how tables are joined, and checking whether the right indexes are being used, it becomes much clearer what is slowing the query down.",
        "Small, clean adjustments to query structure or indexes—tested carefully before moving to production—often bring batch runtimes back to normal and prevent downstream delays."
      ],
      snippet: `-- Filtering with a direct date range so indexes can be used cleanly\nSELECT account_id, status, updated_date\nFROM member_authorizations\nWHERE updated_date >= '2026-01-01'\n  AND updated_date <  '2026-02-01';`
    },
    {
      id: "note-monthend-close",
      date: "Work Note · 03",
      readTime: "2 min read",
      topic: "Production Operations",
      title: "Checklist Habits for Month-End Closing & Post-Patch Checks",
      excerpt:
        "Simple ways to keep HCPT monitoring, month-end database consolidation, and post-patch validation smooth and accurate.",
      body: [
        "Month-end closing windows, Tuesday HCPT schedules, and production patching all depend on steady follow-through and clear checklists.",
        "Before closing or patching starts, I confirm job schedules and dependencies in Automic, double-check user and database access where needed, and note expected outputs.",
        "After jobs or patches finish, I run quick validation queries, verify that consolidation and reporting tasks completed without errors, and confirm portal functionality is working properly for end users."
      ],
      snippet: `-- Quick check to verify scheduled jobs completed cleanly\nSELECT job_name, status, completed_time\nFROM job_run_history\nWHERE run_date = CURRENT_DATE\nORDER BY completed_time DESC;`
    }
  ]
};
