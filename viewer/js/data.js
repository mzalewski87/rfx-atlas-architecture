/**
 * RFx Atlas — architecture data model.
 *
 * This file is the single source of truth for the viewer: layout (zones, nodes, links),
 * component specifications, request/data flows, failure scenarios and the guided
 * walkthrough. The engine (diagram.js, animations.js, scenarios.js, app.js) is generic.
 *
 * KEEP IN SYNC with docs/ARCHITECTURE.md and docs/DEPLOYMENT.md in the RFx Atlas
 * repository: every architectural change there updates this file in the same change.
 *
 * Layout units are SVG pixels on a 1740 x 1060 canvas. Nodes: {id, x, y, w, h}.
 */

const ARCHITECTURE_DATA = {
  projectInfo: {
    title: "RFx Atlas",
    subtitle: "Interactive Architecture Viewer & Resilience Simulator",
    badge: "GKE · Vertex AI",
    repoUrl: "https://github.com/mzalewski87/rfx-atlas-architecture",
    lastReviewed: "2026-12-14"
  },

  canvas: { width: 1740, height: 1060 },

  // ------------------------------------------------------------------ zones ---
  zones: [
    { id: "zone-workstation", x: 30, y: 30, w: 940, h: 160, cls: "zone-external",
      title: "Engineer workstation", sub: "Browser · gcloud IAP tunnel · deployment tooling · backups kept off-platform" },
    { id: "zone-sources", x: 1000, y: 30, w: 710, h: 160, cls: "zone-external",
      title: "Public documentation sources (GET only, rate-limited, identified)", sub: "Egress through Cloud NAT" },
    { id: "zone-gcp", x: 30, y: 230, w: 1680, h: 800, cls: "zone-gcp",
      title: "Google Cloud project — region europe-west4", sub: "Terraform: deploy/terraform · no public endpoint" },
    { id: "zone-vpc", x: 50, y: 350, w: 1060, h: 660, cls: "zone-vpc",
      title: "VPC rfx-atlas-vpc", sub: "subnet 10.60.0.0/20 · pods 10.64.0.0/14 · services 10.68.0.0/20" },
    { id: "zone-gke", x: 70, y: 400, w: 770, h: 410, cls: "zone-gke",
      title: "GKE Autopilot — private nodes · namespace rfx-atlas", sub: "default-deny ingress · Workload Identity" },
    { id: "zone-psa", x: 70, y: 840, w: 1020, h: 150, cls: "zone-psa",
      title: "Private Services Access (VPC peering)", sub: "Cloud SQL — private IP only, TLS required" },
    { id: "zone-managed", x: 1130, y: 350, w: 560, h: 660, cls: "zone-managed",
      title: "Google-managed services", sub: "reached over Private Google Access" }
  ],

  // ------------------------------------------------------------------ nodes ---
  nodes: [
    { id: "browser", x: 50, y: 85, w: 200, h: 64, icon: "browser", title: "Web browser", sub: "React UI · SSE" },
    { id: "tunnel", x: 270, y: 85, w: 200, h: 64, icon: "tunnel", title: "IAP tunnel", sub: "gcloud start-iap-tunnel · :8080" },
    { id: "tooling", x: 490, y: 85, w: 165, h: 64, icon: "tooling", title: "Deploy tooling", sub: "terraform · docker" },
    { id: "offsite", x: 675, y: 85, w: 280, h: 64, icon: "lock", title: "Off-platform backup", sub: "encrypted .rfxbak + passphrase" },

    { id: "src-techdocs", x: 1012, y: 78, w: 168, h: 46, icon: "docs", title: "techdocs", sub: "docs.paloaltonetworks.com" },
    { id: "src-gitbook", x: 1186, y: 78, w: 168, h: 46, icon: "gitbook", title: "Cortex GitBook", sub: "Cortex / Cortex Cloud" },
    { id: "src-pandev", x: 1360, y: 78, w: 168, h: 46, icon: "docs", title: "pan.dev · Mintlify", sub: "Docusaurus · Portkey · XCOR" },
    { id: "src-idira", x: 1534, y: 78, w: 168, h: 46, icon: "lock", title: "Idira docs", sub: "vendor module · off" },
    { id: "src-github", x: 1012, y: 132, w: 168, h: 46, icon: "github", title: "GitHub (P2)", sub: "PANW · cyberark" },
    { id: "src-koi", x: 1186, y: 132, w: 168, h: 46, icon: "lock", title: "Koi docs", sub: "authenticated (headless)" },
    { id: "src-www", x: 1360, y: 132, w: 168, h: 46, icon: "docs", title: "paloaltonetworks.com", sub: "datasheets · authorised PDFs" },
    { id: "src-community", x: 1534, y: 132, w: 168, h: 46, icon: "docs", title: "LIVEcommunity (P3)", sub: "escalation only" },

    { id: "iam-user", x: 60, y: 272, w: 260, h: 56, icon: "iam", title: "Cloud IAM", sub: "IAP port per person · kubectl · secrets" },
    { id: "control-plane", x: 340, y: 272, w: 300, h: 56, icon: "control", title: "GKE control plane", sub: "private endpoint only · no external access" },
    { id: "iap", x: 660, y: 272, w: 300, h: 56, icon: "shield", title: "Identity-Aware Proxy", sub: "TCP forwarding · IAM per port" },
    { id: "gateway-ilb", x: 470, y: 355, w: 230, h: 40, icon: "gke", title: "Internal load balancer", sub: "gateway-internal · access VM only" },
    { id: "access-vm", x: 720, y: 355, w: 220, h: 40, icon: "lock", title: "Access VM", sub: "no external IP · 8080 UI · 8888 kubectl" },

    { id: "gateway", x: 90, y: 455, w: 220, h: 64, icon: "nginx", title: "gateway", sub: "nginx · UI + /api proxy", badge: "×2" },
    { id: "api", x: 330, y: 455, w: 220, h: 64, icon: "api", title: "api", sub: "FastAPI · REST · SSE", badge: "×2" },
    { id: "worker", x: 570, y: 455, w: 250, h: 64, icon: "worker", title: "worker", sub: "analysis · OCR · translation · index", badge: "×4" },
    { id: "netpol", x: 90, y: 575, w: 220, h: 64, icon: "shield", title: "NetworkPolicy", sub: "default-deny · gateway→api" },
    { id: "init", x: 330, y: 575, w: 220, h: 64, icon: "job", title: "init job", sub: "migrations · first admin" },
    { id: "sync", x: 570, y: 575, w: 250, h: 64, icon: "sync", title: "sync", sub: "engine modules · doc sync · Koi browser", badge: "×4" },
    { id: "k8s-secrets", x: 90, y: 700, w: 220, h: 64, icon: "key", title: "Kubernetes Secrets", sub: "DB URL · admin password" },
    { id: "index-cache", x: 330, y: 700, w: 220, h: 64, icon: "index", title: "BM25 index", sub: "in memory · hot reload" },
    { id: "worker-interactive", x: 570, y: 700, w: 250, h: 64, icon: "worker", title: "worker-interactive", sub: "renders · chat · intake · timeline", badge: "×3" },

    { id: "nat", x: 870, y: 455, w: 220, h: 64, icon: "nat", title: "Cloud Router + NAT", sub: "egress for private nodes" },

    { id: "sql", x: 90, y: 900, w: 320, h: 72, icon: "sql", title: "Cloud SQL PostgreSQL 16", sub: "cases · results · users · memory" },
    { id: "queue", x: 430, y: 900, w: 320, h: 72, icon: "queue", title: "Job queue + event log", sub: "SKIP LOCKED · heartbeats · SSE source" },
    { id: "backups", x: 770, y: 900, w: 300, h: 72, icon: "sql", title: "Database backups", sub: "daily + PITR, inside the project" },

    { id: "gcs", x: 1150, y: 410, w: 250, h: 72, icon: "gcs", title: "Cloud Storage", sub: "files · corpus · outputs · index · engines" },
    { id: "secrets", x: 1420, y: 410, w: 250, h: 72, icon: "secret", title: "Secret Manager", sub: "DB · admin · Koi (write-only)" },
    { id: "registry", x: 1150, y: 520, w: 250, h: 72, icon: "registry", title: "Artifact Registry", sub: "app · gateway · sync images" },
    { id: "wi", x: 1420, y: 520, w: 250, h: 72, icon: "iam", title: "Workload Identity", sub: "SA per workload · no keys" },
    { id: "gemini", x: 1150, y: 660, w: 250, h: 72, icon: "gemini", title: "Vertex AI — Gemini", sub: "2.5 in EU · 3.x on global · 4 Argon (global, eu)", badge: "EU+G" },
    { id: "claude", x: 1420, y: 660, w: 250, h: 72, icon: "claude", title: "Vertex AI — Claude", sub: "Sonnet 5.5 · Opus 5.5 · global", badge: "GLOBAL", badgeClass: "warn-bg" },
    { id: "ai-gateway", x: 1150, y: 800, w: 520, h: 72, icon: "shield", title: "Prisma AIRS AI Gateway (Portkey)", sub: "optional, per task · response cache (Redis) · SaaS or hybrid", badge: "OPT" }
  ],

  // ------------------------------------------------------------------ links ---
  // cls: control | data | ai | egress | deploy | secret
  links: [
    { from: "browser", to: "tunnel", cls: "control" },
    { from: "tunnel", to: "iap", cls: "control" },
    { from: "iap", to: "access-vm", cls: "control" },
    { from: "access-vm", to: "gateway-ilb", cls: "control" },
    { from: "gateway-ilb", to: "gateway", cls: "control" },
    { from: "access-vm", to: "control-plane", cls: "deploy" },
    { from: "gateway", to: "api", cls: "data" },
    { from: "api", to: "queue", cls: "data" },
    { from: "api", to: "sql", cls: "data" },
    { from: "worker", to: "queue", cls: "data" },
    { from: "sync", to: "queue", cls: "data" },
    { from: "init", to: "sql", cls: "data" },
    { from: "api", to: "gcs", cls: "data" },
    { from: "worker", to: "gcs", cls: "data" },
    { from: "sync", to: "gcs", cls: "data" },
    { from: "worker", to: "index-cache", cls: "data" },
    { from: "worker", to: "gemini", cls: "ai" },
    { from: "worker", to: "claude", cls: "ai" },
    { from: "worker-interactive", to: "queue", cls: "data" },
    { from: "worker-interactive", to: "gcs", cls: "data" },
    { from: "worker-interactive", to: "index-cache", cls: "data" },
    { from: "worker-interactive", to: "claude", cls: "ai" },
    { from: "worker-interactive", to: "gemini", cls: "ai" },
    { from: "worker", to: "ai-gateway", cls: "ai" },
    { from: "worker-interactive", to: "ai-gateway", cls: "ai" },
    { from: "ai-gateway", to: "claude", cls: "ai" },
    { from: "ai-gateway", to: "gemini", cls: "ai" },
    { from: "worker", to: "secrets", cls: "secret" },
    { from: "api", to: "secrets", cls: "secret" },
    { from: "sync", to: "secrets", cls: "secret" },
    { from: "sync", to: "nat", cls: "egress" },
    { from: "nat", to: "src-techdocs", cls: "egress" },
    { from: "nat", to: "src-koi", cls: "egress" },
    { from: "nat", to: "src-idira", cls: "egress" },
    { from: "nat", to: "src-community", cls: "egress" },
    { from: "tooling", to: "iap", cls: "deploy" },
    { from: "tooling", to: "registry", cls: "deploy" },
    { from: "registry", to: "worker", cls: "deploy" },
    { from: "k8s-secrets", to: "api", cls: "secret" },
    { from: "wi", to: "worker", cls: "secret" },
    { from: "wi", to: "worker-interactive", cls: "secret" },
    { from: "sql", to: "backups", cls: "data" },
    { from: "browser", to: "offsite", cls: "data" }
  ],

  // ------------------------------------------------------------ view presets ---
  presets: [
    { id: "overview", label: "🌐 Overview" },
    { id: "gke", label: "☸️ GKE workloads", focus: "zone-gke", zoom: 1.25, select: "worker" },
    { id: "data", label: "🗄️ Data & secrets", focus: "zone-psa", zoom: 1.05, select: "queue" },
    { id: "ai", label: "✨ Vertex AI", focus: "claude", zoom: 1.35, select: "claude" },
    { id: "gw", label: "🛡️ AI Gateway", focus: "ai-gateway", zoom: 1.35, select: "ai-gateway" },
    { id: "sources", label: "📚 Documentation sync", focus: "zone-sources", zoom: 1.1, select: "sync" },
    { id: "access", label: "🔐 Access path", focus: "access-vm", zoom: 1.3, select: "access-vm" }
  ],

  // ------------------------------------------------------------- components ---
  components: {
    browser: {
      name: "Web browser (RFx Atlas UI)", category: "Client", icon: "browser",
      summary: "React single-page app served by the gateway. Talks only to the relative /api/v1 path on the same origin, so no CORS and no external requests (CSP default-src 'self').",
      details: {
        "Stack": "React 19, TypeScript, Vite, Tailwind",
        "Session": "HTTP-only, SameSite=Strict cookie (rfx_session)",
        "Live updates": "EventSource on /api/v1/events (job, case, result, comment events)",
        "Assistant stream": "POST reply read as a server-sent event stream",
        "Languages": "English / Polish (UI, reports, in-app help)",
        "Roles": "SC/DC · Read-only · Administrator"
      }
    },
    tunnel: {
      name: "IAP tunnel (tunnel client)", category: "Access path", icon: "tunnel",
      summary: "The only way into the platform: an Identity-Aware Proxy TCP tunnel from the engineer's workstation to port 8080 of the access VM. There is no Ingress, no external load balancer and no public IP. Users get it as a tunnel client for macOS and Windows from the user menu (Downloads), filled in with the project and the access VM; only the Google Cloud CLI is needed.",
      details: {
        "Command": "gcloud compute start-iap-tunnel <access VM> 8080 --local-host-port=localhost:8080",
        "Authentication": "Google identity + IAM on the VM's IAP tunnel resource (port 8080 only for users)",
        "Exposure": "Loopback only on the engineer's workstation",
        "Resilience": "Ends at a load balancer, not a pod: survives deploys and node upgrades; the client reconnects after a network drop and the UI reconnects its event stream",
        "Since": "0.21.4 (before: kubectl port-forward over the cluster's DNS endpoint)"
      }
    },
    iap: {
      name: "Identity-Aware Proxy (TCP forwarding)", category: "Access path", icon: "shield",
      summary: "Google's IAP forwards TCP from an authenticated, authorised Google identity to a port of the access VM, which has no external IP. The VM's firewall admits only IAP's address range. Which person may open which port is IAM on the VM's IAP tunnel resource, granted per person.",
      details: {
        "Users": "roles/iap.tunnelResourceAccessor with the condition destination.port == 8080, plus read access to that one VM; no cluster IAM, no Kubernetes RBAC",
        "Operators": "the same role without the port condition (8080 and 8888) and Kubernetes access",
        "Firewall": "35.235.240.0/20 (IAP) → tcp 22, 8080, 8888 on the access VM only",
        "Refused": "a port outside the grant is refused by IAP (4033 not authorized)"
      }
    },
    "access-vm": {
      name: "Access VM", category: "Access path", icon: "lock",
      summary: "One small VM in the VPC, the single entry point for people: it relays the UI to the gateway's internal load balancer and offers operators a proxy to the control plane's private endpoint. No external IP, no service account; reached only through IAP. Stateless — recreated from Terraform.",
      details: {
        "Machine": "e2-small, Debian 12, Shielded VM, OS Login, static internal address",
        "Port 8080 (users)": "socat relay to the internal load balancer gateway-internal",
        "Port 8888 (operators)": "HTTPS CONNECT proxy to the control plane's private endpoint :443 only; kubectl uses it as proxy-url (deploy/kube-access.sh)",
        "Egress": "Cloud NAT for packages only",
        "Source": "deploy/terraform/access.tf"
      }
    },
    "gateway-ilb": {
      name: "Internal load balancer (gateway-internal)", category: "Network", icon: "gke",
      summary: "A Kubernetes Service of type LoadBalancer with the internal annotation: an internal passthrough load balancer in front of the gateway pods, at an address reserved by Terraform. It accepts traffic only from the access VM and has no external address.",
      details: {
        "Service": "gateway-internal (networking.gke.io/load-balancer-type: Internal)",
        "Source ranges": "the access VM's address only (loadBalancerSourceRanges)",
        "Backends": "both gateway replicas — a deploy or node drain never breaks the users' tunnel"
      }
    },
    tooling: {
      name: "Deployment tooling", category: "Deployment", icon: "tooling",
      summary: "Everything needed to deploy from an empty project: preflight checks, Terraform for the infrastructure, deploy.sh for images and manifests, post-deploy.sh for first-run tasks.",
      details: {
        "deploy/preflight.sh": "tools, gcloud + ADC credentials, billing, owner/editor (read-only)",
        "deploy/terraform": "VPC, NAT, GKE Autopilot (private endpoint), access VM + IAP firewall rule, Cloud SQL, bucket, registry, secrets, IAM (~52 resources)",
        "deploy/deploy.sh": "build 3 images (content-hash tags) → push → Secrets → apply → init job → rollout",
        "deploy/post-deploy.sh": "model discovery + first documentation sync",
        "Guide": "docs/DEPLOYMENT.md"
      }
    },
    "src-techdocs": {
      name: "techdocs (docs.paloaltonetworks.com)", category: "Documentation source · P1", icon: "docs",
      summary: "Official product documentation, including Hardware Reference books (dimensions, power, interfaces, certifications) tagged by hardware family.",
      details: { "Engine": "techdocs-aem 1.0.0 (built-in module)", "Diff key": "sitemap lastmod", "Schedule": "daily", "Size": "~20k pages", "Rate": "~1 request/s, identifying User-Agent" }
    },
    "src-gitbook": {
      name: "Cortex documentation (GitBook)", category: "Documentation source · P1", icon: "gitbook",
      summary: "Cortex XSIAM, XDR, XSOAR, Xpanse and Cortex Cloud documentation from the GitBook portal (Markdown source per page).",
      details: { "Engine": "gitbook 1.0.1 (built-in module)", "Diff key": "per-space sitemap lastmod", "Schedule": "daily", "Special case": "HTTP 200 'Page Not Found' pages detected and skipped" }
    },
    "src-pandev": {
      name: "pan.dev, Portkey and Cortex XCOR", category: "Documentation source · P1", icon: "docs",
      summary: "Developer documentation (pan.dev), AI-gateway documentation (Portkey) and Cortex XCOR documentation (formerly Chronosphere). Portkey and XCOR are Mintlify sites read as Markdown source.",
      details: { "Engines": "docusaurus 1.0.0 (pan.dev), mintlify 1.0.1 (Portkey, XCOR) — built-in modules", "pan.dev diff key": "content hash (no lastmod published)", "pan.dev schedule": "daily 03:50 (Europe/Warsaw)", "Portkey": "Markdown source (pages listed on docs.portkey.ai, served from portkey.ai/docs; superseded virtual_key_old mirror skipped), daily 03:20", "XCOR": "source xcor, Markdown source, sitemap lastmod, daily 04:05" }
    },
    "src-idira": {
      name: "Idira documentation (formerly CyberArk)", category: "Documentation source · P1 (off, approval required)", icon: "lock",
      summary: "Identity security documentation, fetched through a vendor module shipped by CyberArk engineering (installed in the sync image only, pinned by version). The module identifies itself honestly and does not emulate a browser. Off by default: an administrator switches it on with the basis of the site owner's approval (recorded with who and when) and writes the module's credentials through a write-only endpoint. A refused session or an empty listing fails loudly with access denied; nothing is worked around.",
      details: { "Engine": "vendor adapter until an administrator activates an uploaded engine module for idira_docs in Knowledge → Engines (credentials applied by the host); the vendor adapter then finishes any run the engine fails", "Network layer": "vendor module 1.0.1, honest User-Agent, sitemap or portal listing (current version, English)", "Credentials": "five Secret Manager secrets created by Terraform; the API writes versions, only sync reads", "Rate": "at most 0.5 requests/s", "Failure state": "blocked, source.access_denied (also on an empty listing)", "Deletions": "never on a failed or empty listing", "Schedule": "weekly (Sunday 04:15)" }
    },
    "src-github": {
      name: "GitHub — PaloAltoNetworks and cyberark", category: "Documentation source · P2", icon: "github",
      summary: "OpenAPI specifications and AIRS repositories from PaloAltoNetworks; Markdown of curated Idira product repositories from the cyberark organisation (Secrets Manager / Conjur, PAM API scripts, cloud deployment, Ansible collection, platform SDK). Supporting evidence below official documentation.",
      details: { "Engine": "github 1.0.0 (built-in module; optional token attached by the host)", "Tier": "P2", "Diff key": "git blob SHA", "Schedule": "daily 03:40" }
    },
    "src-koi": {
      name: "Koi documentation", category: "Documentation source · P1 (authenticated)", icon: "lock",
      summary: "Requires a user account. The sync workload signs in with a headless browser using credentials an administrator entered (write-only). Multi-factor or CAPTCHA steps are never bypassed — a session cookie can be supplied instead.",
      details: { "Engine": "gitbook 1.0.1 with the session the platform holds (the module never sees credentials)", "Credentials": "Secret Manager rfx-atlas-koi-credentials / -session", "Failure state": "auth_required with reason", "Schedule": "daily" }
    },
    "src-community": {
      name: "LIVEcommunity — Palo Alto Networks community", category: "Documentation source · P3", icon: "docs",
      summary: "Knowledge-base articles and blogs of single-product boards, read by an uploaded engine module (khoros). Kept in a separate index of the snapshot and searched only as the last step of the evidence path — when P0 (reference specifications, confirmed memory), P1 documentation and P2 GitHub cover less than 30% of a requirement. A verdict resting on it alone stays Needs verification.",
      details: { "Engine": "khoros 1.0.0 (uploaded, accepted by an administrator)", "Tier": "P3", "Routing": "by board: 27 single-product knowledge-base and blog boards; discussions and multi-product boards never fetched", "Index": "separate P3 index in the same snapshot; never mixed into the main ranking" }
    },
    "src-www": {
      name: "paloaltonetworks.com datasheets", category: "Catalogue + authorised download", icon: "docs",
      summary: "A daily job (05:00) reads the sitemap and the datasheet pages (allowed by robots.txt) into a catalogue: title, edition date, PDF address. The PDFs sit under /content/dam/, which robots.txt asks automated clients to skip; with the site owner's approval for internal use, an administrator can switch on an authorised download that records the basis of that approval. Otherwise administrators upload the PDFs by hand. Either way each file passes the same edition check (older refused, identical skipped, newer replaces).",
      details: { "Catalogue": "daily 05:00, incremental by sitemap lastmod, 1 request/s", "New datasheets": "first seen after the last review and not loaded yet: administrators get a notice until each is loaded or marked reviewed", "Authorised download": "off by default; admin switch records approval, who and when; datasheet PDFs only, identified, 3 s between files; entries an administrator marks Do not update are skipped (an explicit fetch still loads them)", "Other sources": "robots.txt honoured for every other automated fetch" }
    },
    "control-plane": {
      name: "GKE control plane", category: "Kubernetes", icon: "control",
      summary: "Nothing answers from the internet: the API server has a private IP endpoint only, authorised networks allow no external range, and the DNS endpoint accepts no external traffic. Operators reach it through the access VM's proxy over IAP; every request is still authorised by Google IAM and Kubernetes RBAC.",
      details: { "IP endpoint": "private only (enable_private_endpoint, private endpoint enforced)", "Authorised networks": "enabled, no CIDR blocks, Google Cloud public ranges off", "DNS endpoint": "external traffic off (from the VPC it would leave through Cloud NAT and count as external)", "kubectl": "get-credentials --internal-ip + proxy-url through the access VM (deploy/kube-access.sh)", "Release channel": "REGULAR", "Since": "0.21.4, after a security audit flagged the open DNS endpoint" }
    },
    "iam-user": {
      name: "Cloud IAM (operators)", category: "Identity", icon: "iam",
      summary: "People's access is governed by their Google identity: users may open the IAP tunnel to port 8080 of the access VM and nothing else; operators also reach the cluster and Secret Manager (initial admin password).",
      details: { "Deployer": "Owner (or Editor + Project IAM Admin + Service Networking Admin)", "Users": "IAP tunnel role on the access VM, condition destination.port == 8080, plus read access to that VM — granted per person outside Terraform", "Operators": "IAP tunnel role without the port condition + Kubernetes access" }
    },
    gateway: {
      name: "gateway (nginx)", category: "Workload", icon: "nginx",
      summary: "Serves the built web UI and proxies /api to the API. Same origin for UI and API; strict security headers; event streams unbuffered.",
      details: { "Image": "gateway (web/dist + nginx.conf)", "Replicas": "2 on different nodes, disruption budget min 1", "Access": "internal load balancer gateway-internal, reached only from the access VM (IAP); ClusterIP Service for operators", "Resources": "50m CPU / 64–128 Mi", "Headers": "CSP default-src 'self', frame-ancestors 'none', nosniff", "Upload limit": "210 MB", "Identity": "none" }
    },
    api: {
      name: "api (FastAPI)", category: "Workload", icon: "api",
      summary: "REST API, server-sent events, uploads and access control. Enforces per-case access (creator, co-owners, collaborators, read-only members, administrators read-only) on every case endpoint, the job list and the event stream. Streams backups encrypted with the downloader's passphrase and decrypts uploaded ones. Serves the dashboard (case statistics, users online, live pool load) and the business status of cases (owners and administrators, with a comment). Holds no model permission.",
      details: { "Replicas": "2 on different nodes, disruption budget min 1 (stateless between requests)", "Resources": "250m CPU / 512 Mi–1 Gi", "Service account": "rfx-atlas-api", "Permissions": "bucket objects, Koi secret versions (write-only)", "Auth": "Argon2 passwords, server-side sessions", "Contract": "docs/api/openapi.json", "Backups": "encrypt on download, decrypt on upload (4 GiB temporary disk)", "Previews": "DOCX / XLSX / PDF rendered to data, user guide as a PDF", "Memory export": "all memory entries and reference specifications as XLSX or JSON", "Downloads": "IAP tunnel client for macOS / Windows, filled in with the project and the access VM at download; reconnects by itself", "Archive": "archived cases visible to administrators only; restore with a reason", "Team review": "requirements leased one at a time (3 min, renewed), accepted ones never return" }
    },
    worker: {
      name: "worker", category: "Workload", icon: "worker",
      summary: "Claims every job kind except documentation sync from the PostgreSQL queue: OCR, segmentation, judge, evaluation, hardware sizing (appliances and VM-Series credits), translation of generated text, search-index builds and platform backups and restores (and short jobs when idle). With worker-interactive and sync, the only workloads allowed to call Vertex AI.",
      details: { "Replicas": "4 (four analyses at once)", "Resources": "500m CPU / 1–2 Gi", "Excludes": "source.sync and engine jobs", "Evaluation": "4 requirements in parallel, resumable", "Shutdown": "SIGTERM → stop between items, requeue (120 s grace)", "Also runs": "scheduler (Europe/Warsaw: syncs from 03:00, datasheet catalogue 05:00, automatic backup 05:30; one run per slot under a row lock) + orphaned-job reaper" }
    },
    "worker-interactive": {
      name: "worker-interactive", category: "Workload", icon: "worker",
      summary: "The same runner and identity as worker, limited to the short jobs a person waits for (RFX_WORKER_POOL=interactive): document renders and write-back, assistant turns, file intake and content classification, price-list parsing, product-document ingest, model discovery. They never queue behind a long judge or evaluation run.",
      details: { "Replicas": "3", "Resources": "500m CPU / 1–2 Gi", "Service account": "rfx-atlas-worker (Vertex AI)", "Kinds": "queue.INTERACTIVE_KINDS (incl. timeline, tender analysis, procurement-law reading)", "Queue positions": "the Activity panel shows how many jobs of the same pool wait ahead" }
    },
    netpol: {
      name: "NetworkPolicy", category: "Kubernetes security", icon: "shield",
      summary: "Default-deny ingress in the namespace; only the gateway may reach the API. Workers accept no inbound traffic at all.",
      details: { "Policies": "default-deny-ingress · api-from-gateway · gateway-ingress" }
    },
    init: {
      name: "init job", category: "Kubernetes Job", icon: "job",
      summary: "Runs on every deploy before rollout: Alembic migrations and creation of the first administrator (idempotent).",
      details: { "Source": "deploy/k8s/base/init-job.yaml", "Admin password": "from Secret Manager via Kubernetes Secret" }
    },
    sync: {
      name: "sync", category: "Workload", icon: "sync",
      summary: "Documentation synchronisation and engine jobs. Each source is read by a versioned engine module (one per documentation system) running in its own process; the platform owns the transport, so identity, declared hosts and rate limits are enforced by the host, not by the module, and it behaves like the earlier in-process client (robots.txt not consulted, redirects followed). Incremental (lastmod or content hash), resumable, polite (GET only, rate limits, identifying User-Agent). Includes a headless browser for the authenticated Koi source only. A site that refuses the platform's client (Idira today) is reported, never worked around.",
      details: { "Replicas": "4 (four sources in parallel)", "Resources": "500m CPU / 1–2 Gi", "Service account": "rfx-atlas-sync (Vertex AI, Koi and Idira module secret read)", "After a change": "queues one index build (debounced)", "Interrupted": "stops between documents, resumes on another pod", "Job kinds": "source.sync, engine.verify, engine.dry_run", "Engines": "built-in bundles verified at image build; the built-in catalogue is published to the bucket at start for the API" }
    },
    "k8s-secrets": {
      name: "Kubernetes Secrets", category: "Kubernetes", icon: "key",
      summary: "Written by deploy.sh from Secret Manager at deploy time; never stored in manifests or the repository.",
      details: { "rfx-atlas-db": "RFX_DATABASE_URL (sslmode=require)", "rfx-atlas-admin": "initial admin password" }
    },
    "index-cache": {
      name: "BM25 search index", category: "Knowledge", icon: "index",
      summary: "Compact numpy BM25 over ~200k passages from ~40k documents, built by an index.build job and published as a snapshot. API and worker load it into memory and switch when a newer snapshot is published (checked every 60 s).",
      details: { "Build": "~30 s, re-applies product routing and hardware-family tags", "Queries": "3–20 ms", "Duplicates": "identical passages collapsed at query time", "Filters": "product, hardware family (e.g. PA-5400, ION 3200)" }
    },
    nat: {
      name: "Cloud Router + Cloud NAT", category: "Network", icon: "nat",
      summary: "Egress for the private nodes: documentation sync reaches public documentation hosts. No inbound path.",
      details: { "IPs": "automatically allocated", "Logging": "errors only" }
    },
    sql: {
      name: "Cloud SQL — PostgreSQL 16", category: "Data", icon: "sql",
      summary: "System of record: users, cases, members, comments, files, requirements, runs, results, outputs, memory, product documents, sync state, engine versions with their acceptance and audit trail, settings, model-call log; per case the tender analysis (award criteria, clause structure, related requirements), the tender timeline and one embedding vector per requirement row, compared only within that case; @mentions in comments, short team-review leases, and one embedding per case (name and description) used only to warn about a similar archived case.",
      details: { "Connectivity": "private IP only (Private Services Access), TLS required", "Tier": "db-custom-1-3840 (ZONAL)", "Migrations": "Alembic, run by the init job" }
    },
    queue: {
      name: "Job queue + event log", category: "Data", icon: "queue",
      summary: "Jobs are rows claimed with SELECT … FOR UPDATE SKIP LOCKED; running jobs send heartbeats. Every state change is an event row, streamed to browsers over SSE with Last-Event-ID resume.",
      details: { "Retries": "up to 3 attempts",
        "Deferral": "not_before: a job waiting for a knowledge refresh is re-checked every 20 s without holding a worker", "Lost jobs": "no heartbeat for 15 min → job.lost, requeued while attempts remain", "SSE filtering": "per user: only events of cases they may see" }
    },
    backups: {
      name: "Database backups (Cloud SQL)", category: "Data", icon: "sql",
      summary: "Automated daily backups with point-in-time recovery; on-demand backups before risky migrations. They live inside the project — to rebuild the platform elsewhere, use a platform backup kept off-platform.",
      details: { "Window": "02:00 UTC", "PITR": "enabled", "Scope": "database only, same project" }
    },
    offsite: {
      name: "Off-platform backup", category: "Disaster recovery", icon: "lock",
      summary: "An encrypted package of everything the platform created — users, cases, files, results and overrides, team memory, product documents, price lists, settings — downloaded by an administrator and kept outside the platform. A fresh deployment from the repository plus this one file gives the same platform, 1:1.",
      details: {
        "Format": "gzip'd tar (manifest, one JSONL per table, objects) encrypted with AES-256-GCM in 1 MiB frames",
        "Key": "scrypt from the administrator's passphrase — never stored by the platform",
        "Integrity": "header-bound associated data: truncated, reordered or altered files fail",
        "Not included": "documentation corpus and index (re-synced), source credentials, tunnel access (IAP IAM)",
        "Restore": "Backups page (upload → check → type RESTORE) or rfx-atlas-admin backup-restore",
        "Automatic": "every day at 05:30 (Europe/Warsaw); the ten newest packages stay in the bucket", "Reminder": "administrators see a bar while the newest backup is not downloaded, and after 7 days without a download"
      }
    },
    gcs: {
      name: "Cloud Storage bucket", category: "Data", icon: "gcs",
      summary: "Customer files and page images, the documentation corpus (one file per page with metadata), generated outputs, product documents, price lists, index snapshots, engine module bundles (engines/) and backup packages (backups/, the ten newest).",
      details: { "Name": "<project>-rfx-atlas", "Access": "uniform, public access prevented", "Versioning": "on (5 archived versions kept)" }
    },
    secrets: {
      name: "Secret Manager", category: "Security", icon: "secret",
      summary: "Generated database and initial admin passwords; Koi credentials and session written only by the API (no read endpoint exists) and read only by sync.",
      details: { "Replication": "user-managed, europe-west4", "API": "secretVersionManager on Koi secrets", "sync": "secretAccessor on Koi secrets" }
    },
    registry: {
      name: "Artifact Registry", category: "Delivery", icon: "registry",
      summary: "Docker images app, gateway and sync, tagged by a hash of the sources.",
      details: { "Retention": "20 most recent versions", "Pull": "node service account (reader)" }
    },
    wi: {
      name: "Workload Identity", category: "Security", icon: "iam",
      summary: "One Google service account per workload, bound to its Kubernetes service account. No service-account keys anywhere.",
      details: { "api": "bucket objects, Koi secret versions", "worker": "bucket objects, Vertex AI user", "sync": "bucket objects, Vertex AI user, Koi secret read" }
    },
    gemini: {
      name: "Vertex AI — Gemini", category: "Models", icon: "gemini",
      summary: "OCR of scanned pages (verbatim transcription in the source language), in the EU region — and every model task of an EU-resident case: routes whose endpoint is outside the EU switch automatically to Gemini here, including the assistant's tool loop.",
      details: { "OCR (default)": "gemini-3.5-flash-lite → gemini-3.8-flash, global endpoint", "EU-resident / anonymised cases (0.21.3)": "OCR gemini-3.5-flash-lite → 3.8-flash; gemini-4-argon for segmentation, judge, evaluation, assistant, tender analysis and the final review; 3.8-flash for translation — the eu multi-region, processing stays in the EU (Gemini 2.5 is no longer offered to new projects)", "Gemini 4 Argon (0.19.0)": "offered for the tender analysis and the final whole-case audit (another model family than the grader); 1M tokens of context; global and the eu multi-region (EU-resident cases stay in the EU); thinking levels instead of a budget", "Prompt caching": "implicit caching of the shared prompt prefix, logged and priced apart", "Gemma": "not offered as a managed Vertex AI endpoint", "Embeddings (0.15.0)": "text-multilingual-embedding-002 in europe-west4: one vector per requirement row of a case, to find requirements on one attribute stated in several places; never shared across cases or with the knowledge base" }
    },
    "ai-gateway": {
      name: "Prisma AIRS AI Gateway (Portkey)", category: "Models (optional path)", icon: "shield",
      summary: "An optional path to the same Vertex AI models: an administrator configures the gateway once and switches chosen tasks from the native connection to the gateway — for the gateway's policies, observability and response cache. Native Vertex AI stays the default; EU-resident cases always go native.",
      details: { "Where": "managed (SaaS, aigw.portkey.ai) or hybrid (data plane in your own Kubernetes cluster)", "Claude": "Anthropic-compatible /v1/messages, model anthropic.<id>", "Gemini": "OpenAI-compatible /v1/chat/completions (the assistant's tools translated)", "Vertex AI credentials": "held by the gateway (Model Catalog provider) or passed through (the worker's Workload Identity token)", "Cache": "per task: repeated prompts, e.g. a re-run evaluation, answered from the gateway's cache (Redis); simple or semantic, configurable lifetime", "Key": "write-only secret in Secret Manager, read only by the worker", "Privacy": "redaction terms masked before any request leaves the platform; every call logged with tokens and cost" }
    },
    claude: {
      name: "Vertex AI — Claude", category: "Models", icon: "claude",
      summary: "Segmentation, translation, judge, evaluation and the assistant for cases without the EU-residency flag. Runs on the global endpoint until EU quota is available — requests may be processed outside the EU. Routing is a setting, switchable without a release.",
      details: { "Default": "claude-sonnet-5-5 (since 0.6.0)", "Escalation": "claude-opus-5-5 (uncertain verdicts, deep evaluation, deep judge)", "Discovery": "models.discover probes every model per region (incl. the eu multi-region)", "EU multi-region (0.19.2)": "Opus/Sonnet 5.5 answer on eu with EU processing; an option for EU-resident cases, off — measured below the Gemini fallback on one case", "Logged": "every call in llm_calls (tokens, latency, case); cost per case and month from an editable price table" }
    }
  },

  // ----------------------------------------------------------------- flows ---
  trafficFlows: [
    {
      id: "flow-access", name: "1. Sign-in and UI access", color: "#38BDF8",
      description: "How an engineer reaches the platform without any public endpoint.",
      steps: [
        { title: "Authenticated tunnel", text: "The tunnel client (gcloud start-iap-tunnel) opens an Identity-Aware Proxy tunnel to port 8080 of the access VM; IAM on the VM's tunnel resource authorises the engineer's Google identity for that port only.", nodes: ["browser", "tunnel", "iap", "access-vm"] },
        { title: "Gateway", text: "The access VM relays to the gateway's internal load balancer, which accepts only the VM. nginx serves the UI and proxies /api on the same origin.", nodes: ["access-vm", "gateway-ilb", "gateway"] },
        { title: "Sign-in", text: "The API verifies the Argon2 password hash and creates a server-side session; the browser gets an HTTP-only SameSite=Strict cookie.", nodes: ["gateway", "api", "sql"] },
        { title: "Clone", text: "Language, data residency and anonymisation are fixed for a case; a clone copies its files and redaction terms into a new case with new settings and reads the files again.", nodes: ["browser", "api", "gcs", "queue"] },
        { title: "Only my cases", text: "Case lists, jobs and the event stream are filtered to the cases the user created or was invited to (administrators: all, read-only).", nodes: ["api", "queue", "browser"] }
      ]
    },
    {
      id: "flow-ingest", name: "2. Tender upload and ingest", color: "#10B981",
      description: "A tender document becomes atomic, classified requirements with anchors into the source file.",
      steps: [
        { title: "Upload", text: "The browser uploads XLSX/DOCX/PDF/TXT/MD/JPEG/TIFF (≤200 MB). The API stores the original in Cloud Storage and queues file.inspect.", nodes: ["browser", "gateway", "api", "gcs"] },
        { title: "Queue", text: "The job row is claimed by the worker with SKIP LOCKED; progress events stream back to the browser.", nodes: ["api", "queue", "worker"] },
        { title: "Extract and OCR", text: "Text is extracted with anchors (sheet/row, paragraph, page). A requirement table is read by its header row: the requirement column, the identifier, the category and the customer's clarification are told apart, and the row is kept for the screens (0.19.3; cases read earlier are repaired once by the case.repair_columns job, keeping verdicts, comments and reviews). A row with its own identifier is one requirement: the model classifies and translates it but never splits it (0.20.0); a segmentation batch the model cannot process is retried in halves, and earlier cases can join split rows back from their settings (case.merge_rows). Scanned pages are rendered and transcribed by Gemini (global; EU-resident cases: the eu multi-region).", nodes: ["worker", "gcs", "gemini"] },
        { title: "Anonymisation review", text: "For a case created with the anonymisation review (a setting fixed at creation, like the languages and EU residency), a local scan — no model — proposes people, organisations, contact data, addresses and checksum-validated identifiers. The anonymisation review also forces EU data residency. Processing waits until the engineer ticks what to redact; from then on every model call of the case masks those terms and stays in the EU.", nodes: ["worker", "sql", "browser"] },
        { title: "Classify the file", text: "worker-interactive tags each file with its content (offer description, functional / organisational / legal / additional requirements, other). A file with nothing technical only gets a suggestion to exclude its requirements — the engineer decides. Every format can be previewed.", nodes: ["worker-interactive", "claude", "sql"] },
        { title: "Redact, then segment", text: "Redaction terms are masked, then Claude splits blocks into atomic requirements with English working text; block references keep the anchors. EU-resident cases use Gemini on the eu multi-region instead.", nodes: ["worker", "claude", "gemini"] },
        { title: "Timeline", text: "After ingest and after each answer letter the worker reads every date and term of the tender (case.timeline): stated dates, relative terms (\"within 30 days of signing\"), and deadlines the contracting authority's letters move (history kept). Code then builds the timeline on the country's calendar: when the case uses its country's procurement law, its statutory terms fill what the documents leave out (with article and quote) — laws are added per country (file or official link), read into rules whose quotes are checked against the text, and used only after another engineer confirms them (four eyes); the Polish law is built in — and the selection and contract estimated as the earliest possible; an engineer sets the regime or corrects a date with a reason. Shown as a strip with the next deadlines at the top of the case when switched on in the case settings (otherwise opened from there).", nodes: ["worker", "claude", "sql", "browser"] },
        { title: "Ready", text: "Requirements are stored; case.state events refresh the case view live.", nodes: ["worker", "sql", "queue", "browser"] },
        { title: "Files later", text: "Files can be added, replaced or deleted at any time except while the judge or an evaluation reads them; a late file is ingested on its own and older results are marked out of date. A replaced file is settled after segmentation: rows whose text did not change keep their id, so results, overrides and comments carry over; the rest is reported in the file list.", nodes: ["browser", "api", "worker", "sql"] }
      ]
    },
    {
      id: "flow-eval", name: "3. Judge and evaluation", color: "#FA582D",
      description: "Retrieval-grounded grading with escalation and a policy layer that can only lower a verdict.",
      steps: [
        { title: "Knowledge state", text: "Before the judge or any evaluation the UI shows the index date and an estimated refresh time. Refreshing queues the chosen syncs; the analysis job defers itself in the queue (not_before) until the syncs and the index build finish, then loads the new index. Or the user proceeds with the current state.", nodes: ["browser", "api", "queue", "sync", "index-cache"] },
        { title: "Judge", text: "A fit profile from retrieval plus Claude's justified recommendation: which products cover which requirements — on Sonnet, or on Opus 5.5 when the engineer ticks the stronger model. The engineer confirms the offer scope.", nodes: ["worker", "index-cache", "claude"] },
        { title: "Tender analysis", text: "Before sizing and grading the worker reads the tender as a whole, once per case and again when its rows change: the award criteria (from the instructions to bidders when loaded, else the other documents' scored sections, else the wording rule — a solution the documents only permit scores no better than what they require); the structure of split clauses and of clauses that permit another solution (which items are the requirement, which only describe the alternative or its conditions, and which branch the offer takes); and requirements on one attribute stated in several places, found by EU embeddings of the case's rows (or shared attribute terms) and confirmed by the model. Roles and families go into every item's grading context; an engineer's setting is never replaced.", nodes: ["worker", "gemini", "claude", "sql"] },
        { title: "Retrieve", text: "The evidence path P0 > P1 > P2 > P3. For each requirement: confirmed memory and reference specifications (P0), in-scope passages with the best ones of every offered component (products an offered licence includes count as offered, e.g. XDR within XSIAM), labelled out-of-offer passages; a named hardware model (e.g. PA-5430) pulls its family's Hardware Reference and datasheets. A requirement with a hardware figure gets the hardware catalogue comparison of the model selected for the whole specification (and its alternatives above and below), and that model's datasheet passages; a verdict contradicting the catalogue is re-checked by the stronger model. Ordered P0, P1, P2. Only when they cover less than 30% of the requirement are up to three LIVEcommunity (P3) passages added from the separate P3 index, and the result says so.", nodes: ["worker", "index-cache", "sql"] },
        { title: "Grade", text: "Claude Sonnet 5.5 names the offered components the requirement is about and grades only against them, reading an item such as \"R190 (a)\" within its clause (source block, parent, lead-in, sibling items); it returns verdict, justification, cited snippets and verbatim decisive phrases (validated server-side). Vendor support and services requirements are graded against support, services and Unit 42 datasheets, licensing requirements against the uploaded licensing guides (internal — never linked in customer documents); only obligations of the supplier on the ground (on-site engineers, local helpdesk, logistics) are partner clauses, not graded.", nodes: ["worker", "claude"] },
        { title: "Escalate", text: "Uncertain verdicts (partial, needs verification, low confidence) are re-graded by Claude Opus 5.5. PARTIAL answers are split into what is met and what is not; NEEDS VERIFICATION into what is certain and what must be verified.", nodes: ["worker", "claude"] },
        { title: "Policy layer", text: "Deterministic rules only weaken: no citation, community-only sources, product outside the offer, low term coverage (community passages never count toward it).", nodes: ["worker", "sql"] },
        { title: "Engineer review of evidence", text: "In the requirement details an engineer marks cited documents that matched only by similar words as unrelated: they are stored on the requirement (who, when, why), the requirement is graded again at once without them, and they are never its evidence again — later runs and the final review included. Restoring one re-grades it. An engineer's override always stands.", nodes: ["browser", "api", "queue", "worker", "sql"] },
        { title: "Final case review", text: "Before the results are counted, the worker looks at the whole case: a whole-case audit by the stronger model reads every verdict at once (with the offer, the selected hardware, the award criteria, clause logic and related requirements) and flags those that do not hold up, met ones included; then hardware groups without an engineer's choice take the smallest model meeting all their figures, then every verdict still needing verification, partially met or contradicting the hardware catalogue is graded again by the stronger model with the big picture, the offer, the selected hardware and the related requirements; a changed verdict records from and to, and products outside the offer that would settle open requirements are proposed (one click adds one and re-grades exactly those). Items describing only a permitted alternative the offer does not take become not applicable once the clause's own requirement is met; verdicts justified with hardware models outside the selection, and not-met verdicts whose attribute is met elsewhere in the documents, are graded again with the related requirements and the award criteria in view. Engineer overrides are never touched.", nodes: ["worker", "claude", "index-cache", "sql"] },
        { title: "Hardware sizing", text: "Hardware requirements become measurable constraints from the tender's original wording, matched in code against the per-model figures read from the loaded datasheets (decryption throughput approximated by Threat Prevention). Quantities come from the case documents — a mandatory HA requirement means at least a pair — and capacities scale across units only where the documents say they share the load; the choice ranks models across all offered families by unmet figures, then unknown ones, then units, then size; one device is one group (a clause's sub-items together, class-wide clauses applied to each device); build figures (redundant hot-swappable power supplies, height, storage) come from each model's Hardware Reference, each with its source; only sites the order covers are priced and only models still sold are proposed — each is checked against the active price list, and one without an orderable device SKU is marked and never recommended; Claude advises a model and quantity with reasons, but the choice is the smallest model meeting every figure (minimum compliance — an advice that only adds headroom is shown, not followed). Figures of a device the documents only permit (e.g. an external SSL inspection appliance) form a permitted-alternative group, not priced unless an engineer includes it, and the load it would carry is required of the main device instead. Virtual appliances are sized whenever the documents require them: VM-Series / CN-Series in vCPUs and Software NGFW credits, Prisma SD-WAN virtual ION by role and vCPUs (PAN-VION SKU); ION SD-WAN throughput is compared through the published IPsec figure. A changed quantity is an override with its author. Parts a tender orders for the customer's own appliances (cards, modules) are read with their quantity range and devices; the family and SKU come from the price list rows that sell the part and are confirmed by the engineer (0.21.0).", nodes: ["worker", "claude", "sql"] },
        { title: "Translate", text: "In a Polish case, a case.translate job translates justifications and the judge's rationale and reasons, and stores them beside the English originals; cited evidence is never translated. The UI can switch back to the original.", nodes: ["worker", "claude", "sql"] },
        { title: "Engineer knowledge", text: "An override needs the engineer's written justification (links optional). By default it becomes a global, authored memory entry for the chosen products — Polish is translated to English by the worker. It is used in grading only after a second engineer confirms it (four eyes, attested, with history; confirmations can be withdrawn).", nodes: ["browser", "api", "sql", "worker"] },
        { title: "Live review", text: "result.updated events stream to the browser; engineers override verdicts (raising needs a source) and comment. A normally skipped clause can be sent for model evaluation (reason kept), the filtered set re-evaluated in the latest run, and overrides carry into a new run.", nodes: ["queue", "api", "browser"] },
        { title: "Licence sizing", text: "case.licence_sizing counts the offer's software per vendor metric (users, Mbps, sites by bandwidth tier, endpoints, GB/day) from a sourced licensing catalogue: Claude proposes quantities (only with the rows behind them), editions, add-ons, support plan and professional services, following the uploaded licensing guides and Pricing & Packaging FAQs (cited, contradictions with the catalogue flagged); engineers change any of it with a reason (history kept); lines are computed in code and every SKU is resolved in the price list.", nodes: ["worker", "claude", "sql"] }
      ]
    },
    {
      id: "flow-outputs", name: "4. Outputs and write-back", color: "#A855F7",
      description: "Compliance matrix, summary, BOM, or the answers written into the customer's own file — a clause split into parts for grading is answered there as a whole, with one verdict by its own and/or logic.",
      steps: [
        { title: "Confirm and request", text: "The engineer confirms having reviewed every requirement and the assessment; they become the document's owner. Read-only members download existing documents but generate none. The API queues output.render.", nodes: ["browser", "api", "queue"] },
        { title: "Render", text: "worker-interactive reads the run and, for write-back, the original file; XLSX/DOCX are filled in a copy (with Engineer notes and Documentation columns), PDF annotated; stored translations are reused. The executive summary is client-ready — logo, statistics, blockers, proposed hardware — and closes with the owner's sign-off stamp.", nodes: ["worker-interactive", "sql", "gcs"] },
        { title: "Bill of materials", text: "With an official price list (every sheet parsed; eliminated, lab, NFR and past end-of-life SKUs excluded): appliance SKUs, per-device subscriptions and support for the tender's term, HA-pair SKUs, the smallest virtual Panorama licence, Software NGFW credits for VM-Series, extended prices and a total. A model with no device SKU (no longer sold) gets a note instead of an empty price; file names keep national letters. From the licence sizing: software licences and subscriptions, support and professional services in their own sections; products licensed through another product's add-on get no empty line, a SKU missing from the price list lists candidates, a manual price is flagged.", nodes: ["worker-interactive", "gcs", "sql"] },
        { title: "Download", text: "output.ready event; the file is downloaded through the API with its server-side name.", nodes: ["gcs", "api", "gateway", "browser"] }
      ]
    },
    {
      id: "flow-chat", name: "5. Assistant turn", color: "#F59E0B",
      description: "A tool-using model loop that runs in worker-interactive; the API only relays the stream.",
      steps: [
        { title: "Message", text: "POST to the chat session (general or per case; access to the case is checked). The API queues chat.turn and keeps the response open as a stream.", nodes: ["browser", "api", "queue"] },
        { title: "Tool loop", text: "worker-interactive runs Claude (Gemini function calling for EU-resident cases) with tools: search_knowledge (hardware-aware), case_overview, requirement_verdict, list_requirements (bulk), web_search (Gemini with Google Search grounding, unofficial; off for EU-resident and anonymised cases), propose_memory, propose_override, generate_report (a downloadable XLSX/PDF — the conversation or a model-composed report) — up to 20 steps, then an answer from what was gathered. Files the engineer attached to the conversation (extracted at upload) are given to the model as context.", nodes: ["worker-interactive", "claude", "gemini", "index-cache", "sql"] },
        { title: "Stream", text: "Tool calls, results and the Markdown answer with documentation links stream back; proposals wait for the engineer's approval (a verdict change shows from and to, written in the case's result language); a long turn keeps streaming and the interface waits for its stored answer instead of timing out; a generated report appears as a download. A case conversation inherits the case's residency and redaction; a general one does not.", nodes: ["worker-interactive", "queue", "api", "browser"] }
      ]
    },
    {
      id: "flow-sync", name: "6. Documentation sync and index build", color: "#22C55E",
      description: "Incremental, scheduled mirroring of official documentation into the corpus and a new index snapshot.",
      steps: [
        { title: "Schedule", text: "The scheduler (in every worker) queues source.sync on each source's cron, evaluated in Europe/Warsaw: every source nightly from 03:00, ten minutes apart, unless an administrator set another schedule or manual only in Knowledge; a sync pod claims it.", nodes: ["queue", "sync"] },
        { title: "Fetch politely", text: "The source's engine module lists and extracts; every request goes through the platform transport: GET only, declared hosts, ~1 request/s, identifying User-Agent, via Cloud NAT; robots.txt is not consulted and redirects are followed, as with the earlier adapters. Only changed pages are fetched (lastmod or content hash).", nodes: ["sync", "nat", "src-techdocs"] },
        { title: "Corpus", text: "Each page is stored with its product and tier; sync state is recorded per document.", nodes: ["sync", "gcs", "sql"] },
        { title: "Index build", text: "A changed sync queues one debounced index.build; the worker builds BM25 for P0/P1/P2 and a separate one for P3 (LIVEcommunity), applying current product routing and hardware tags, and publishes both in one snapshot.", nodes: ["queue", "worker", "gcs"] },
        { title: "Hot swap", text: "API and worker load the new snapshot within 60 s; no restart.", nodes: ["gcs", "index-cache", "api"] }
      ]
    },
    {
      id: "flow-koi", name: "7. Authenticated source (Koi)", color: "#E879F9",
      description: "Write-only credentials, headless sign-in, no challenge bypass.",
      steps: [
        { title: "Enter credentials", text: "An administrator enters the Koi e-mail and password; the API adds a Secret Manager version. No endpoint ever returns them.", nodes: ["browser", "api", "secrets"] },
        { title: "Sign in", text: "The sync pod reads the secret and signs in with a headless browser.", nodes: ["secrets", "sync", "nat", "src-koi"] },
        { title: "Challenge?", text: "On MFA or CAPTCHA the source becomes auth_required; an administrator can paste a session cookie instead.", nodes: ["sync", "sql", "browser"] }
      ]
    },
    {
      id: "flow-deploy", name: "8. Deployment pipeline", color: "#94A3B8",
      description: "From an empty project to a running platform.",
      steps: [
        { title: "Preflight", text: "preflight.sh checks tools, credentials, billing, rights and the two bootstrap APIs (Service Usage, Cloud Resource Manager); the Claude models are enabled once per project in Model Garden (accepting the provider's terms cannot be automated) and checked with check-models.sh.", nodes: ["tooling", "iam-user", "claude", "gemini"] },
        { title: "Infrastructure", text: "Terraform (one state per project) enables APIs and creates the VPC, NAT, GKE Autopilot (automatic upgrades only in a nightly maintenance window), Cloud SQL, bucket, registry, secrets and Workload Identity bindings.", nodes: ["tooling", "control-plane", "sql", "gcs", "secrets", "wi"] },
        { title: "Images", text: "deploy.sh builds app, gateway and sync images (linux/amd64) with content-hash tags and pushes them.", nodes: ["tooling", "registry"] },
        { title: "Secrets and manifests", text: "Database URL and admin password go from Secret Manager into Kubernetes Secrets; manifests are applied.", nodes: ["secrets", "k8s-secrets", "control-plane"] },
        { title: "Migrate and roll out", text: "The init job migrates the database and creates the first admin; deployments roll out; running jobs are handed over gracefully.", nodes: ["init", "sql", "gateway", "api", "worker", "sync"] }
      ]
    },
    {
      id: "flow-backup", name: "9. Backup and rebuild", color: "#F43F5E",
      description: "Everything the platform created leaves it as one encrypted file, and comes back on a fresh deployment.",
      steps: [
        { title: "Create", text: "The scheduler queues an automatic backup every day at 05:30 (an administrator can also create one); backup.create reads every non-transient table in one transaction and the user objects (case files, outputs, price lists, product documents) into a package in the bucket.", nodes: ["browser", "api", "queue", "worker", "sql", "gcs"] },
        { title: "Download encrypted", text: "The API streams the package encrypted with the administrator's passphrase (AES-256-GCM, scrypt); the passphrase is never stored. The file is kept outside the platform.", nodes: ["gcs", "api", "gateway", "browser", "offsite"] },
        { title: "Rebuild", text: "A new platform is deployed from the repository: Terraform, deploy.sh, migrations, the first administrator.", nodes: ["tooling", "control-plane", "registry", "init", "sql"] },
        { title: "Upload and check", text: "The administrator uploads the file with its passphrase; the API decrypts it and checks the format and schema version before anything is replaced.", nodes: ["offsite", "browser", "api", "gcs"] },
        { title: "Restore", text: "backup.restore streams the package into Cloud Storage, replaces every backed-up table in one transaction, removes what the backup lacks and signs everyone out. A move to another Google Cloud project is exactly this: a fresh deployment there plus a restore, with the old one left untouched; users keep their accounts and passwords.", nodes: ["worker", "sql", "gcs", "queue"] },
        { title: "Re-sync", text: "The documentation re-syncs and the index rebuilds by themselves; source credentials and tunnel access are set up again.", nodes: ["sync", "nat", "src-techdocs", "worker", "index-cache"] }
      ]
    },
    {
      id: "flow-workflow", name: "10. Case workflow, questions and dashboard", color: "#0EA5E9",
      description: "From the first answer to the outcome: questions to the customer, business status, and the dashboard.",
      steps: [
        { title: "Big picture", text: "Before the judge, the worker reads every document row into the tender's big picture (organisation, sites and links, users, whether sites need equipment); each kind of site carries its order scope (in the order, outside it, optional) and placement; the judge fits the whole deployment and sizing turns in-scope sites into device groups — sites outside the order or only forecast are shown but not priced until an engineer includes them, and a public cloud takes no appliance.", nodes: ["worker", "claude", "sql"] },
        { title: "Questions to the customer", text: "For requirements that are unclear or not met as written, the worker writes one question each, phrased so that 'yes' means compliance; they leave as a signed-off XLSX.", nodes: ["browser", "api", "queue", "worker", "claude", "gcs"] },
        { title: "Answers and re-grading", text: "The customer's filled questionnaire is imported — or any document of the customer's answers to bidders' questions (ours and others'; letter, PDF, a signed scan read through OCR): clarify.answers reads it into question-and-answer pairs and links each to the requirements it concerns (cited points, content, our questions; confirmed by the model, correctable). Linked requirements are graded again with the answers as context; an answer that changes a requirement counts as its new wording. Answers never become knowledge.", nodes: ["browser", "api", "queue", "worker", "gemini", "claude", "gcs", "sql"] },
        { title: "Business status", text: "An owner moves the case to awaiting customer reply, final answer sent, won, lost or archived — always with a comment, kept as history.", nodes: ["browser", "api", "sql"] },
        { title: "Dashboard", text: "Cases by status and step, users online (session activity in the last 5 minutes) and the live load of each worker pool, refreshed every 10 seconds; model tokens and cost month to date, per case and per model, from the logged calls and a dated price table.", nodes: ["browser", "api", "sql", "queue"] }
      ]
    }
    ,{
      id: "flow-model-native", name: "11. Model call — native (default)", color: "#64748B",
      description: "How every task calls a model unless an administrator switches it: straight to Vertex AI.",
      steps: [
        { title: "Prepare", text: "The worker builds the prompt for one requirement and masks the case's redaction terms.", nodes: ["worker", "sql"] },
        { title: "Vertex AI", text: "It calls Claude (or Gemini) on Vertex AI with its Workload Identity: no key, no intermediary.", nodes: ["worker", "wi", "claude"] },
        { title: "Every call billed", text: "A repeated prompt — the same requirement graded again — is a new model call, logged with its tokens and cost.", nodes: ["claude", "worker", "sql"] }
      ]
    },
    {
      id: "flow-model-gateway", name: "12. Model call — through the AI Gateway (cache miss)", color: "#14B8A6",
      description: "The same call for a task switched to Prisma AIRS AI Gateway: the first time a prompt is seen.",
      steps: [
        { title: "Configured once", text: "An administrator set the gateway URL, how it reaches Vertex AI and the cache policy, and the API key (write-only in Secret Manager); model routing switched this task to the gateway with Cache ticked. EU-resident cases still go native.", nodes: ["browser", "api", "secrets", "sql"] },
        { title: "To the gateway", text: "The worker masks redaction terms, reads the key and calls the gateway: Claude on /v1/messages, Gemini on /v1/chat/completions, with the cache policy in x-portkey-config.", nodes: ["worker", "secrets", "ai-gateway"] },
        { title: "Cache miss", text: "The gateway has not seen this prompt: it applies its policies and forwards it to the model on Vertex AI (x-portkey-cache-status: MISS).", nodes: ["ai-gateway", "claude", "gemini"] },
        { title: "Stored", text: "The answer returns through the gateway, which keeps it in its cache (Redis) for the configured lifetime; the platform logs the call with its tokens and cost.", nodes: ["claude", "ai-gateway", "worker", "sql"] }
      ]
    },
    {
      id: "flow-model-cache-hit", name: "13. Model call — cache hit on the AI Gateway", color: "#22C55E",
      description: "The same prompt again — an evaluation re-run by mistake or on purpose: answered from the cache.",
      steps: [
        { title: "Same prompt", text: "The evaluation runs again; the worker sends a prompt identical to one the gateway has answered.", nodes: ["worker", "ai-gateway"] },
        { title: "Cache hit", text: "The gateway answers from its cache (x-portkey-cache-status: HIT) in a fraction of a second; no model on Vertex AI is called.", nodes: ["ai-gateway"] },
        { title: "Not billed", text: "The platform records the call as answered from the cache: left out of the cost, counted on the dashboard as what the cache saved.", nodes: ["ai-gateway", "worker", "sql", "browser"] }
      ]
    },
    {
      id: "flow-engines", name: "14. Engine version: upload, acceptance, switch", color: "#F97316",
      description: "A new version of a documentation engine goes from an uploaded package to a source, with an administrator's acceptance, a dry run and one-click rollback.",
      steps: [
        { title: "Upload", text: "An administrator uploads a .rfxmod package in Knowledge → Engines. The API stores it in the bucket by digest; versions are immutable.", nodes: ["browser", "api", "gcs"] },
        { title: "Automated checks", text: "engine.verify runs in the sync workload: digests, manifest, reproducible wheel, locked dependencies, no own network client, the module's tests and the conformance suite on its recorded fixtures — offline. The report is stored with the version.", nodes: ["queue", "sync", "gcs", "sql"] },
        { title: "Acceptance", text: "The administrator reviews the report, README, RECON and CHANGELOG and accepts the version with a statement of responsibility; who, when, digest and supplier are recorded. No publisher keys.", nodes: ["browser", "api", "sql"] },
        { title: "Dry run", text: "engine.dry_run runs the candidate on the source with a page cap and compares it in memory with the stored state: listed and skipped counts, doc_id overlap, pages that would change. Nothing in the corpus changes.", nodes: ["queue", "sync", "nat", "sql"] },
        { title: "Activate or roll back", text: "Activation binds the version from the next sync; rollback restores the previous one. Every change is audited.", nodes: ["browser", "api", "sql"] },
        { title: "Automatic fallback", text: "If the uploaded version fails during a sync (crash, hang, unloadable bundle), the built-in version of the engine with the same doc_id scheme finishes the same run. The job reports the fallback, the source shows it until the next engine change, and the history records it; the binding stays for the administrator to decide.", nodes: ["sync", "queue", "sql", "browser"] },
        { title: "Delete and re-upload", text: "An administrator can delete an uploaded version bound to no source (and not being verified or dry-run): the API removes its row and its package from the bucket, the audit keeps the digest and reason, and a corrected package can be uploaded under the same version — it starts over at the automated checks and acceptance. Built-in versions cannot be deleted.", nodes: ["browser", "api", "sql", "gcs"] }
      ]
    }
  ],

  // -------------------------------------------------------------- scenarios ---
  scenarios: [
    {
      id: "scn-gateway-cache", tag: "AI Gateway", name: "Evaluation re-run through the AI Gateway",
      description: "The evaluation task is switched to Prisma AIRS AI Gateway with the cache; the same evaluation runs twice, then the gateway becomes unreachable.",
      steps: [
        { phase: "First run", status: "normal", message: "Every requirement is a cache miss: the gateway forwards each prompt to Claude on Vertex AI and stores the answer; cost as with the native connection.", affectedNodes: ["worker", "ai-gateway", "claude"] },
        { phase: "Run again", status: "action", message: "The same requirements are graded again: identical prompts are cache hits, answered by the gateway in a fraction of a second without calling the model.", affectedNodes: ["worker", "ai-gateway"] },
        { phase: "Saved", status: "restored", message: "The dashboard leaves the cached calls out of the cost and shows what the cache saved.", affectedNodes: ["sql", "browser"] },
        { phase: "Gateway unreachable", status: "failure", message: "Calls routed through the gateway fail and are recorded as needing verification; native tasks are unaffected.", affectedNodes: ["ai-gateway", "worker"] },
        { phase: "Back to native", status: "restored", message: "An administrator switches the task back to the native connection — one setting, no redeploy — and re-evaluates the affected requirements.", affectedNodes: ["browser", "api", "worker", "claude"] }
      ]
    },
    {
      id: "scn-rebuild", tag: "Disaster recovery", name: "Platform rebuilt from scratch",
      description: "The whole environment is gone — cluster, database, bucket — and the platform must come back as it was.",
      steps: [
        { phase: "Lost", status: "failure", message: "Nothing is left in the project: no database, no files, no in-project database backups.", affectedNodes: ["sql", "gcs", "backups"] },
        { phase: "Redeploy", status: "action", message: "Terraform and deploy.sh stand up an empty platform from the repository in about 30 minutes.", affectedNodes: ["tooling", "iap", "access-vm", "control-plane", "init"] },
        { phase: "Restore", status: "action", message: "The administrator uploads the latest off-platform backup with its passphrase and restores it: users, cases, files, results, overrides, memory, price lists and settings return 1:1.", affectedNodes: ["offsite", "api", "worker", "sql", "gcs"] },
        { phase: "Back in service", status: "restored", message: "Users sign in with their own passwords; the documentation re-syncs and the index rebuilds in the background; source credentials and tunnel access are re-applied.", affectedNodes: ["browser", "sync", "index-cache"] }
      ]
    },
    {
      id: "scn-busy", tag: "Load", name: "Several consultants at once",
      description: "Two evaluations run while other consultants render documents and ask the assistant.",
      steps: [
        { phase: "Analyses running", status: "normal", message: "Both worker replicas grade one evaluation each (4 requirements in parallel per replica).", affectedNodes: ["worker", "claude"] },
        { phase: "Short jobs arrive", status: "action", message: "A write-back render and an assistant turn are queued; worker-interactive claims them at once instead of waiting behind the analyses.", affectedNodes: ["worker-interactive", "queue"] },
        { phase: "Backlog visible", status: "failure", message: "A third evaluation waits; the Activity panel shows its position in the analysis queue.", affectedNodes: ["queue", "browser"] },
        { phase: "Drains", status: "restored", message: "The next free worker claims it. If waits become routine, raise the worker replicas (queue-depth autoscaling is the next step).", affectedNodes: ["worker"] }
      ]
    },
    {
      id: "scn-worker-restart", tag: "Rolling deploy", name: "Worker restarted mid-evaluation",
      description: "A deploy or node upgrade sends SIGTERM to the worker while an evaluation is running.",
      steps: [
        { phase: "Running", status: "normal", message: "The worker grades requirements (4 in parallel) and commits each result as it finishes.", affectedNodes: ["worker"] },
        { phase: "SIGTERM", status: "failure", message: "Kubernetes signals termination (120 s grace period).", affectedNodes: ["worker"] },
        { phase: "Graceful stop", status: "action", message: "The worker stops between batches, commits, and requeues the job without spending an attempt.", affectedNodes: ["worker", "queue"] },
        { phase: "Resume", status: "restored", message: "The new pod claims the job and grades only the requirements without a result. Nothing is graded twice.", affectedNodes: ["worker", "sql"] }
      ]
    },
    {
      id: "scn-worker-crash", tag: "Crash", name: "Worker disappears without warning",
      description: "The pod is killed (out of memory, node failure) and never signals.",
      steps: [
        { phase: "Heartbeats stop", status: "failure", message: "The running job stops updating its heartbeat.", affectedNodes: ["worker", "queue"] },
        { phase: "Reaper", status: "action", message: "Every worker runs a reaper each minute; after 15 minutes of silence the job is marked job.lost.", affectedNodes: ["queue"] },
        { phase: "Requeue", status: "restored", message: "While attempts remain (3), the job is requeued and resumes on a healthy worker; evaluation skips finished requirements.", affectedNodes: ["worker"] }
      ]
    },
    {
      id: "scn-model", tag: "Model outage", name: "Vertex AI call fails or has no quota",
      description: "Claude returns errors, times out, or the routed region has no quota.",
      steps: [
        { phase: "Call fails", status: "failure", message: "The client retries with backoff; the call still fails.", affectedNodes: ["claude"] },
        { phase: "Isolation", status: "action", message: "One requirement's failure is recorded as grading_error (needs verification) — the run continues. A failed judge falls back to the evidence profile only.", affectedNodes: ["worker", "sql"] },
        { phase: "Diagnose", status: "action", message: "Settings → Check available models runs models.discover: ✓/✗ per model and region with the reason (no access, no quota).", affectedNodes: ["worker", "claude", "gemini"] },
        { phase: "Reroute", status: "restored", message: "An administrator changes the route (model or region) in Settings; the next job uses it — no release.", affectedNodes: ["api", "sql"] }
      ]
    },
    {
      id: "scn-sync-interrupted", tag: "Long job", name: "Documentation sync interrupted",
      description: "A multi-hour techdocs sync is running when the sync pod is replaced.",
      steps: [
        { phase: "Interrupted", status: "failure", message: "SIGTERM reaches the sync pod mid-listing.", affectedNodes: ["sync"] },
        { phase: "Hand-over", status: "action", message: "The sync stops between documents, records its state and requeues; the second sync replica or the new pod picks it up within seconds.", affectedNodes: ["sync", "queue"] },
        { phase: "Incremental", status: "restored", message: "Already stored pages are skipped by their diff key; nothing is fetched twice.", affectedNodes: ["sync", "gcs", "src-techdocs"] }
      ]
    },
    {
      id: "scn-engine-fallback", tag: "Engine module", name: "Uploaded engine version fails during a sync",
      description: "An administrator activated an externally built engine version on a source; in the nightly sync the module crashes.",
      steps: [
        { phase: "Crash", status: "failure", message: "The uploaded module fails in its own process (defect, hang or a bundle that cannot be loaded); the platform process is unaffected.", affectedNodes: ["sync"] },
        { phase: "Fallback", status: "action", message: "The same run is finished by the built-in version of the engine with the same doc_id scheme, so stored pages keep their keys and nothing is deleted.", affectedNodes: ["sync", "nat", "src-pandev"] },
        { phase: "Reported", status: "action", message: "The job result names the failed version, the version used and the reason; the source shows 'built-in engine used' and the engine history records it.", affectedNodes: ["sync", "sql", "api", "browser"] },
        { phase: "Decision", status: "restored", message: "The binding is unchanged: the administrator rolls back or switches the source and the supplier ships a fix as a new version.", affectedNodes: ["browser", "api", "sql"] }
      ]
    },
    {
      id: "scn-tunnel", tag: "Client", name: "Tunnel or network drops",
      description: "The engineer's network drops and the IAP tunnel breaks. (A deploy or a node upgrade does not: the tunnel ends at the internal load balancer, which keeps serving from the remaining gateway replica.)",
      steps: [
        { phase: "Drop", status: "failure", message: "The browser loses the gateway; the event stream disconnects.", affectedNodes: ["tunnel", "browser"] },
        { phase: "Jobs continue", status: "action", message: "Jobs run server-side and are unaffected.", affectedNodes: ["worker", "queue"] },
        { phase: "Reconnect", status: "restored", message: "The tunnel client notices the failed health check and opens a new IAP tunnel; EventSource reconnects with Last-Event-ID and the UI refetches — no event is lost.", affectedNodes: ["tunnel", "iap", "access-vm", "gateway-ilb", "gateway", "api", "browser"] }
      ]
    },
    {
      id: "scn-access", tag: "Security", name: "Unauthorised access attempts",
      description: "A user tries to open or change a case that is not theirs.",
      steps: [
        { phase: "Direct link", status: "failure", message: "An outsider opens a case URL or its run, file, output or event stream.", affectedNodes: ["browser", "api"] },
        { phase: "Hidden", status: "action", message: "case_access returns 404 — the case's existence is not disclosed; events of other cases are filtered out of the stream.", affectedNodes: ["api", "queue"] },
        { phase: "Read-only", status: "action", message: "A read-only member may view, download and comment; any change returns 403. Only the creator deletes, retyping the name.", affectedNodes: ["api", "sql"] }
      ]
    },
    {
      id: "scn-koi-challenge", tag: "Authenticated source", name: "Koi sign-in challenge",
      description: "The documentation provider presents MFA or a CAPTCHA.",
      steps: [
        { phase: "Challenge", status: "failure", message: "The headless sign-in meets a challenge it must not bypass.", affectedNodes: ["src-koi", "sync"] },
        { phase: "Flagged", status: "action", message: "The source becomes auth_required with the reason; other sources are unaffected.", affectedNodes: ["sync", "sql"] },
        { phase: "Session cookie", status: "restored", message: "An administrator pastes a session cookie (write-only); the next sync uses it.", affectedNodes: ["browser", "api", "secrets", "sync"] }
      ]
    },
    {
      id: "scn-idira-refused", tag: "Approved source", name: "Idira documentation refuses the client",
      description: "The source is approved and switched on, but the site still answers automated clients with a 'Page not found' page.",
      steps: [
        { phase: "Approval", status: "action", message: "An administrator switches the source on, entering the basis of the site owner's approval; it is recorded with their name and the time.", affectedNodes: ["browser", "api", "sql"] },
        { phase: "Probe", status: "failure", message: "The weekly sync asks the vendor module for pages; the site refuses the client or answers 'Page not found' everywhere, so the listing is empty.", affectedNodes: ["sync", "nat", "src-idira"] },
        { phase: "Reported", status: "action", message: "The job fails with source.access_denied and the source shows blocked; no browser emulation, borrowed cookies or other identity is tried. Other sources are unaffected.", affectedNodes: ["sync", "sql"] },
        { phase: "Allowed", status: "restored", message: "Once the site owner issues credentials (written through the write-only endpoint) or allows the platform's User-Agent or outbound address, the next sync lists and fetches at most 0.5 requests/s and the index is rebuilt.", affectedNodes: ["sync", "src-idira", "gcs"] }
      ]
    }
  ],

  // --------------------------------------------------------- presentation ---
  presentationSlides: [
    { title: "1. What RFx Atlas does", focus: "global", zoom: 1.0, content: `
      <p>RFx Atlas answers RFI / RFP / RFQ documents against the Palo Alto Networks portfolio: it ingests the tender, splits it into requirements, recommends the fitting products, grades every requirement against official documentation and produces a compliance matrix, a summary, a bill of materials and the customer's own file with answers filled in — in English and Polish.</p>
      <div class="callout-box"><strong>Every verdict is a proposal.</strong> The platform shows its evidence — cited passages with the decisive phrases highlighted — so an engineer can check it quickly.</div>` },
    { title: "2. No public endpoint", focus: "access-vm", zoom: 1.35, content: `
      <p>Nothing is reachable from the internet: no Ingress, no external load balancer, no public IP, and the GKE control plane has a <strong>private endpoint only</strong>. People enter through one small <strong>access VM</strong> without an external IP, over <strong>Identity-Aware Proxy</strong>: users open port 8080, relayed to the gateway's internal load balancer; operators open port 8888, a proxy to the control plane. IAM decides per person and per port — users get the UI port and nothing in the cluster. Nodes are private; Cloud SQL has a private IP only.</p>` },
    { title: "3. Five workloads, one queue", focus: "zone-gke", zoom: 1.25, content: `
      <ul><li><strong>gateway</strong> — UI and /api proxy (same origin).</li><li><strong>api</strong> — REST, event stream, access control; no model permission.</li><li><strong>worker</strong> ×2 — the analysis pipeline, translation, index builds.</li><li><strong>worker-interactive</strong> ×2 — document renders, assistant turns, file intake, so they never wait behind an analysis.</li><li><strong>sync</strong> ×4 — documentation mirroring through versioned engine modules, engine verification and dry runs.</li></ul>
      <p>They coordinate through a PostgreSQL job queue (SKIP LOCKED, heartbeats) and an event log streamed to browsers.</p>` },
    { title: "4. Least privilege", focus: "wi", zoom: 1.35, content: `
      <p>One service account per workload via Workload Identity — no keys. Only the workers (worker, worker-interactive) and sync may call Vertex AI. Koi credentials are write-only through the API and readable only by sync. Inside the namespace, a default-deny NetworkPolicy lets only the gateway reach the API.</p>` },
    { title: "5. Grounded grading", focus: "index-cache", zoom: 1.3, content: `
      <p>Each requirement is graded against passages retrieved from ~40k synced documents (BM25), confirmed institutional memory and, for named hardware models, that family's Hardware Reference and datasheets. Claude Sonnet grades; Opus 5.5 re-checks uncertain verdicts; a deterministic policy layer can only lower a verdict.</p>` },
    { title: "6. Models and data residency", focus: "claude", zoom: 1.35, content: `
      <p>Gemini OCR runs on the global endpoint (EU-resident cases: the eu multi-region). Claude runs on the Vertex AI <strong>global</strong> endpoint until EU quota is granted — requests may be processed outside the EU. A case flagged <strong>EU data residency</strong> switches automatically: every task whose model runs outside the EU uses Gemini on the eu multi-region instead (Gemini 4 Argon, 3.8 Flash, the OCR pair; embeddings stay in europe-west4). Routing is a setting: a discovery job checks which models answer in which region, and a route change needs no release.</p>` },
    { title: "7. Official knowledge, politely", focus: "zone-sources", zoom: 1.1, content: `
      <p>Documentation is mirrored incrementally: GET only, rate-limited, identifying User-Agent. Each source is read by a versioned engine module (one per documentation system) in its own process; the platform owns the transport, so these rules hold for every engine, including ones uploaded by external teams — accepted by an administrator, tried in a dry run, rolled back in one click, with the built-in version finishing any run an uploaded one fails. Every source syncs nightly from 03:00; datasheet pages feed a catalogue checked daily, with new datasheets flagged for review; the PDFs, which robots.txt asks automated clients to skip, arrive by an administrator-authorised download (site owner's approval recorded) or by manual upload, both through the same edition check.</p>` },
    { title: "8. Built to recover", focus: "queue", zoom: 1.2, content: `
      <p>Deploys hand running jobs over gracefully; lost workers are detected by heartbeats; evaluations and syncs resume where they stopped; one failed model call never sinks a run. See the Failure Simulator tab.</p>` },
    { title: "9. Reproducible deployment", focus: "tooling", zoom: 1.35, content: `
      <p>An empty Google Cloud project with billing is enough: <code>preflight.sh</code> → Terraform → <code>deploy.sh</code> → <code>post-deploy.sh</code>. The step-by-step guide is <code>docs/DEPLOYMENT.md</code> in the private repository.</p>` },
    { title: "10. Data that survives the platform", focus: "offsite", zoom: 1.35, content: `
      <p>Everything the team creates — cases, files, verdict overrides, team memory, price lists, settings, accounts — leaves the platform as one <strong>encrypted backup file</strong> (AES-256-GCM, passphrase never stored). A fresh deployment plus that file gives the same platform, 1:1; the documentation corpus re-syncs by itself.</p>
      <div class="callout-box"><strong>Keep a recent backup off-platform.</strong> A backup is made automatically every day at 05:30; administrators are reminded until the newest one is downloaded.</div>` }
  ]
};
