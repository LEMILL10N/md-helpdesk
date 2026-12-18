import React, { FormEvent, useEffect, useState } from "react";
import { configureEcho, echo } from "@laravel/echo-react";

configureEcho({
    broadcaster: "reverb",
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: window.location.hostname,
    wsPort: Number(import.meta.env.VITE_REVERB_PORT || 8080),
    wssPort: Number(import.meta.env.VITE_REVERB_PORT || 8080),
    forceTLS: (import.meta.env.VITE_REVERB_SCHEME || "http") === "https",
    enabledTransports: ["ws", "wss"],
});

if (typeof window !== "undefined") {
    echo()
        .channel("tickets")
        .listen(".TicketCreated", () => window.location.reload());
}
import { createRoot } from "react-dom/client";
import {
    BarChart,
    Bar,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import {
    Archive,
    BarChart3,
    Bell,
    BookOpen,
    ClipboardList,
    CircleHelp,
    Eye,
    EyeOff,
    Headphones,
    LayoutDashboard,
    LifeBuoy,
    LogOut,
    Menu,
    Package,
    Plus,
    Search,
    Settings,
    ShieldCheck,
    SlidersHorizontal,
    Users,
    X,
} from "lucide-react";
import "../css/app.css";
type User = {
    id: number;
    name: string;
    email: string;
    role: "employee" | "admin";
    phone?: string;
};
type Ticket = any;
type Lang = "en" | "fr";
const api = async (path: string, o: RequestInit = {}) => {
    const h: any = {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(o.headers || {}),
    };
    const t = localStorage.getItem("md_token");
    if (t) h.Authorization = `Bearer ${t}`;
    const r = await fetch(`/api${path}`, { ...o, headers: h });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw Error(d.message || "Request failed");
    return d;
};
let currentLang: Lang = (localStorage.getItem("md_lang") as Lang) || "en";
const translations: Record<string, string> = {
    Dashboard: "Tableau de bord",
    Tickets: "Tickets",
    "Create Ticket": "Créer un ticket",
    "My Equipment": "Mon équipement",
    "Knowledge Base": "Base de connaissances",
    Users: "Utilisateurs",
    Reports: "Rapports",
    "Profile & Settings": "Profil et paramètres",
    Workspace: "Espace de travail",
    "Internal IT Service Desk": "Service informatique interne",
    "All systems operational": "Tous les systèmes fonctionnent",
    "Last checked just now": "Vérifié à l’instant",
    Open: "Ouvert",
    "In Progress": "En cours",
    Resolved: "Résolu",
    Healthy: "Opérationnel",
    "New ticket": "Nouveau ticket",
    "Visible tickets": "Tickets visibles",
    "Service status": "État du service",
    "Ticket queue": "File des tickets",
    "Click any ticket to view details and current status.":
        "Cliquez sur un ticket pour voir ses détails et son statut.",
    "Search tickets...": "Rechercher des tickets...",
    "No tickets found.": "Aucun ticket trouvé.",
    Requester: "Demandeur",
    Category: "Catégorie",
    Priority: "Priorité",
    Status: "Statut",
    Assignee: "Assigné à",
    Updated: "Mis à jour",
    Unassigned: "Non assigné",
    "Save ticket": "Enregistrer le ticket",
    Cancel: "Annuler",
    "Select category": "Sélectionner une catégorie",
    Description: "Description",
    "Submit ticket": "Envoyer le ticket",
    "Add user": "Ajouter un utilisateur",
    "Edit user": "Modifier l’utilisateur",
    "Manage people, roles, and department access.":
        "Gérer les utilisateurs, les rôles et les accès aux services.",
    Administrator: "Administrateur",
    Employee: "Employé",
    "Publish article": "Publier un article",
    "Read article →": "Lire l’article →",
    "Close article": "Fermer l’article",
    "Search articles...": "Rechercher des articles...",
    "Total tickets": "Total des tickets",
    Critical: "Critique",
    "By category": "Par catégorie",
    "By status": "Par statut",
    "Profile settings": "Paramètres du profil",
    "Save changes": "Enregistrer les modifications",
    "Full name": "Nom complet",
    "Email address": "Adresse e-mail",
    Phone: "Téléphone",
    "Profile updated successfully.": "Profil mis à jour avec succès.",
};
const T = (value: string) =>
    currentLang === "fr" ? translations[value] || value : value;
Object.assign(translations, {
    "MD HelpDesk workspace": "Espace de travail MD HelpDesk",
    "Track your service desk activity and support requests.":
        "Suivez votre activité et vos demandes de support.",
    "Search, review, and manage authorized support requests.":
        "Recherchez et gérez les demandes autorisées.",
    "Give IT enough context to resolve your issue quickly.":
        "Donnez suffisamment de contexte au support informatique.",
    "Search troubleshooting guidance before opening a request.":
        "Consultez les guides avant de créer une demande.",
    "Operational performance from real ticket data.":
        "Performances basées sur les données réelles.",
    "Manage your account information and workspace preferences.":
        "Gérez vos informations et vos préférences.",
    "Click any ticket to view details and current status.":
        "Cliquez sur un ticket pour voir ses détails et son statut.",
    "Live data": "Données en direct",
    "Ticket volume": "Volume des tickets",
    "Last seven days": "Les sept derniers jours",
    "Role-protected operations": "Opérations protégées par rôle",
    "Access is protected": "Accès protégé",
    "Open full queue →": "Ouvrir toute la file →",
    "New ticket": "Nouveau ticket",
    "Search troubleshooting guidance before opening a request.":
        "Consultez les guides avant de créer une demande.",
    "Create a support ticket": "Créer une demande de support",
    "Reports & Analytics": "Rapports et analyses",
    "My Equipment": "Mon équipement",
    "Devices assigned to your account.": "Appareils attribués à votre compte.",
    "Manage people, roles, and department access.":
        "Gérer les utilisateurs, les rôles et les accès.",
    "Knowledge Base": "Base de connaissances",
    "Publish knowledge article": "Publier un article de connaissance",
    Title: "Titre",
    Summary: "Résumé",
    "Article body": "Corps de l’article",
    Publish: "Publier",
    Edit: "Modifier",
    "Save user": "Enregistrer l’utilisateur",
    Password: "Mot de passe",
    Role: "Rôle",
    Joined: "Inscrit le",
    Action: "Action",
    "Edit asset": "Modifier l’équipement",
    "Device name": "Nom de l’appareil",
    "Under Maintenance": "En maintenance",
    "Save asset": "Enregistrer l’équipement",
    "Request distribution": "Répartition des demandes",
    "Current lifecycle": "Cycle actuel",
    "Your profile is visible to the support team.":
        "Votre profil est visible par l’équipe support.",
    "Save changes": "Enregistrer les modifications",
});
const nav = [
    ["Dashboard", LayoutDashboard, "staff"],
    ["Tickets", ClipboardList, "all"],
    ["Create Ticket", Plus, "all"],
    ["Knowledge Base", BookOpen, "all"],
    ["Users", Users, "staff"],
    ["Reports", BarChart3, "staff"],
    ["Profile & Settings", Settings, "staff"],
] as const;
function translateDom() {
    if (typeof document === "undefined") return;
    document.documentElement.lang = currentLang;
    const map =
        currentLang === "fr"
            ? translations
            : Object.fromEntries(
                  Object.entries(translations).map(([en, fr]) => [fr, en]),
              );
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
    );
    let node: Node | null;
    while ((node = walker.nextNode())) {
        const value = node.nodeValue || "";
        const trimmed = value.trim();
        if (trimmed && map[trimmed])
            node.nodeValue = value.replace(trimmed, map[trimmed]);
    }
}
function App() {
    // A browser refresh starts a fresh login flow instead of restoring a saved account.
    const [user, setUser] = useState<User | null>(null);
    const [active, setActive] = useState("Dashboard");
    const [loading, setLoading] = useState(false);
    const [mobile, setMobile] = useState(false);
    const saveUser = (u: User) => {
        localStorage.setItem("md_user", JSON.stringify(u));
        setUser(u);
    };
    const login = (u: User, t: string) => {
        localStorage.setItem("md_token", t);
        saveUser(u);
        setLoading(false);
    };
    const logout = async () => {
        try {
            await api("/logout", { method: "POST" });
        } catch {}
        localStorage.removeItem("md_user");
        localStorage.removeItem("md_token");
        setUser(null);
    };
    useEffect(() => {
        if (user)
            api("/me")
                .then(saveUser)
                .catch(logout)
                .finally(() => setLoading(false));
    }, []);
    if (!user && !loading) return <Login onLogin={login} />;
    if (loading)
        return (
            <div className="loading-screen">
                <LifeBuoy />
                <span>Loading MD HelpDesk…</span>
            </div>
        );
    const allowed = nav.filter(
        ([, , p]) =>
            p === "all" ||
            (p === "staff" && user.role === "admin") ||
            (p === "employee" && user.role === "employee"),
    );
    return (
        <div className="app-shell">
            <aside className={"sidebar " + (mobile ? "mobile-open" : "")}>
                <div className="brand">
                    <div className="brand-mark">
                        <LifeBuoy size={20} />
                    </div>
                    <div>
                        <strong>MD HelpDesk</strong>
                        <small>Internal IT Service Desk</small>
                    </div>
                    <button
                        className="icon-btn close-nav"
                        onClick={() => setMobile(false)}
                    >
                        <X size={18} />
                    </button>
                </div>
                <div className="workspace-label">WORKSPACE</div>
                <nav>
                    {allowed.map(([label, Icon]) => (
                        <button
                            key={label}
                            className={
                                "nav-item " + (active === label ? "active" : "")
                            }
                            onClick={() => {
                                setActive(label);
                                setMobile(false);
                            }}
                        >
                            <Icon size={18} />
                            <span>{label}</span>
                        </button>
                    ))}
                </nav>
                <div className="sidebar-bottom">
                    <div className="status-card">
                        <i className="status-dot" />
                        <div>
                            <strong>All systems operational</strong>
                            <small>Last checked just now</small>
                        </div>
                    </div>
                    <div className="user-mini">
                        <div className="avatar">{initials(user.name)}</div>
                        <div>
                            <strong>{user.name}</strong>
                            <small>{role(user.role)}</small>
                        </div>
                        <button
                            className="icon-btn"
                            onClick={() => setActive("Profile & Settings")}
                            title="Open profile"
                        >
                            <Settings size={15} />
                        </button>
                    </div>
                </div>
            </aside>
            <main className="main">
                <header className="topbar">
                    <button
                        className="icon-btn menu-btn"
                        onClick={() => setMobile(true)}
                    >
                        <Menu size={21} />
                    </button>
                    <div className="breadcrumb">
                        <span>Workspace</span>
                        <b>/</b>
                        <strong>{active}</strong>
                    </div>
                    <div className="top-actions">
                        <Bell size={19} />
                        <button
                            className="top-user"
                            onClick={() => setActive("Profile & Settings")}
                        >
                            <div className="avatar small">
                                {initials(user.name)}
                            </div>
                            <span>{user.name}</span>
                        </button>
                    </div>
                </header>
                <div className="content">
                    <Page
                        active={active}
                        user={user}
                        go={setActive}
                        update={saveUser}
                    />
                </div>
            </main>
        </div>
    );
}
function Page({
    active,
    user,
    go,
    update,
}: {
    active: string;
    user: User;
    go: (x: string) => void;
    update: (u: User) => void;
}) {
    useEffect(() => {
        translateDom();
        const observer = new MutationObserver(translateDom);
        observer.observe(document.body, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [currentLang, active]);
    const current =
        user.role === "employee" && active === "Dashboard" ? "Tickets" : active;
    if (current === "Dashboard" || current === "Tickets")
        return (
            <TicketsExperience
                key={active}
                dashboard={current === "Dashboard"}
                go={go}
                staff={user.role !== "employee"}
            />
        );
    if (current === "Create Ticket")
        return <Create done={() => go("Tickets")} />;
    if (current === "My Equipment") return <Equipment mine />;
    if (current === "Knowledge Base")
        return <KnowledgeExperience staff={user.role !== "employee"} />;
    if (current === "Users") return <UsersPage />;
    if (current === "IT Assets") return <Equipment mine={false} />;
    if (current === "Reports") return <Reports />;
    return <SettingsPage user={user} update={update} />;
}
function Layout({
    title,
    sub,
    children,
}: {
    title: string;
    sub: string;
    children: React.ReactNode;
}) {
    return (
        <>
            <div className="page-head">
                <div>
                    <div className="eyebrow">MD HelpDesk workspace</div>
                    <h1>{title}</h1>
                    <p>{sub}</p>
                </div>
            </div>
            {children}
        </>
    );
}
function Head({ title, sub }: { title: string; sub: string }) {
    return (
        <div className="panel-head">
            <div>
                <h2>{title}</h2>
                <p>{sub}</p>
            </div>
        </div>
    );
}
function Stat({
    icon: Icon,
    label,
    value,
    tone,
}: {
    icon: any;
    label: string;
    value: string;
    tone: string;
}) {
    return (
        <div className="stat-card">
            <div className={"stat-icon " + tone}>
                <Icon size={18} />
            </div>
            <div className="stat-copy">
                <span>{label}</span>
                <strong>{value}</strong>
                <small>Live data</small>
            </div>
        </div>
    );
}
function Badge({ v }: { v: string }) {
    return (
        <span className={"badge " + v.toLowerCase().replaceAll(" ", "-")}>
            <i />
            {v}
        </span>
    );
}
function initials(n: string) {
    return n
        .split(" ")
        .map((x) => x[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}
function role(r: string) {
    return r === "admin" ? "Administrator" : "Employee";
}
function pretty(v: string) {
    return v.replaceAll("_", " ").replace(/\b\w/g, (x) => x.toUpperCase());
}
function date(v: string) {
    return v
        ? new Date(v).toLocaleString(undefined, {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
          })
        : "—";
}
function TicketsPage({
    dashboard,
    go,
}: {
    dashboard: boolean;
    go: (x: string) => void;
}) {
    const [data, setData] = useState<Ticket[]>([]);
    const [q, setQ] = useState("");
    useEffect(() => {
        api("/tickets").then((x) => setData(x.data || []));
    }, []);
    const open = data.filter(
        (x) => !["resolved", "closed"].includes(x.status),
    ).length;
    return (
        <Layout
            title={dashboard ? "Dashboard" : "Tickets"}
            sub={
                dashboard
                    ? "Track your service desk activity and support requests."
                    : "Search, review, and manage authorized support requests."
            }
        >
            <div className="page-head-actions">
                <button
                    className="primary-btn"
                    onClick={() => go("Create Ticket")}
                >
                    <Plus size={17} /> New ticket
                </button>
            </div>
            {dashboard && (
                <>
                    <div className="stats-grid">
                        <Stat
                            icon={ClipboardList}
                            label="Visible tickets"
                            value={String(data.length)}
                            tone="blue"
                        />
                        <Stat
                            icon={CircleHelp}
                            label="Open"
                            value={String(open)}
                            tone="amber"
                        />
                        <Stat
                            icon={ShieldCheck}
                            label="Resolved"
                            value={String(
                                data.filter((x) => x.status === "resolved")
                                    .length,
                            )}
                            tone="green"
                        />
                        <Stat
                            icon={Headphones}
                            label="Service status"
                            value="Healthy"
                            tone="purple"
                        />
                    </div>
                    <div className="dashboard-grid">
                        <div className="panel">
                            <Head title="Ticket volume" sub="Last seven days" />
                            <div className="chart-wrap">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={[12, 18, 14, 23, 19, 7, 4].map(
                                            (tickets, i) => ({
                                                name: [
                                                    "Mon",
                                                    "Tue",
                                                    "Wed",
                                                    "Thu",
                                                    "Fri",
                                                    "Sat",
                                                    "Sun",
                                                ][i],
                                                tickets,
                                            }),
                                        )}
                                    >
                                        <CartesianGrid
                                            vertical={false}
                                            stroke="#eef1f6"
                                        />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <Tooltip />
                                        <Bar
                                            dataKey="tickets"
                                            fill="#3976e8"
                                            radius={[5, 5, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="panel">
                            <Head
                                title="Workflow"
                                sub="Role-protected operations"
                            />
                            <div className="workflow-note">
                                <ShieldCheck size={22} />
                                <div>
                                    <strong>Access is protected</strong>
                                    <small>
                                        Every account sees only permitted
                                        records.
                                    </small>
                                </div>
                            </div>
                            <button
                                className="secondary-btn"
                                onClick={() => go("Tickets")}
                            >
                                Open full queue →
                            </button>
                        </div>
                    </div>
                </>
            )}
            <div className="panel tickets-panel">
                <Head
                    title="Ticket queue"
                    sub="Live records from the database"
                />
                <div className="toolbar">
                    <div className="search">
                        <Search size={17} />
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search tickets..."
                        />
                    </div>
                    <button className="filter-btn">
                        <SlidersHorizontal size={16} /> Filters
                    </button>
                </div>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                {[
                                    "Reference",
                                    "Requester",
                                    "Category",
                                    "Priority",
                                    "Status",
                                    "Assignee",
                                    "Updated",
                                ].map((x) => (
                                    <th key={x}>{x}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data
                                .filter((x) =>
                                    `${x.reference} ${x.title} ${x.requester}`
                                        .toLowerCase()
                                        .includes(q.toLowerCase()),
                                )
                                .map((x) => (
                                    <tr
                                        key={x.id}
                                        onClick={() => go("Tickets")}
                                    >
                                        <td>
                                            <strong className="ticket-ref">
                                                {x.reference}
                                            </strong>
                                            <span className="ticket-title">
                                                {x.title}
                                            </span>
                                        </td>
                                        <td>{x.requester}</td>
                                        <td>{x.category}</td>
                                        <td>
                                            <Badge v={pretty(x.priority)} />
                                        </td>
                                        <td>
                                            <Badge v={pretty(x.status)} />
                                        </td>
                                        <td>{x.technician || "Unassigned"}</td>
                                        <td className="muted">
                                            {date(x.updated_at)}
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                    {!data.length && (
                        <div className="empty-state">No tickets found.</div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
function Create({ done }: { done: () => void }) {
    const [cats, setCats] = useState<any[]>([]);
    const [f, setF] = useState({
        title: "",
        description: "",
        category_id: "",
        priority: "medium",
    });
    const [error, setError] = useState("");
    useEffect(() => {
        api("/categories").then(setCats);
    }, []);
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await api("/tickets", {
                method: "POST",
                body: JSON.stringify({
                    ...f,
                    category_id: Number(f.category_id),
                }),
            });
            done();
        } catch (x: any) {
            setError(x.message);
        }
    };
    return (
        <Layout
            title="Create a support ticket"
            sub="Give IT enough context to resolve your issue quickly."
        >
            <div className="form-card">
                {error && <div className="error-banner">{error}</div>}
                <form onSubmit={submit}>
                    <label>
                        Title
                        <input
                            required
                            value={f.title}
                            onChange={(e) =>
                                setF({ ...f, title: e.target.value })
                            }
                        />
                    </label>
                    <label>
                        Category
                        <select
                            required
                            value={f.category_id}
                            onChange={(e) =>
                                setF({ ...f, category_id: e.target.value })
                            }
                        >
                            <option value="">Select category</option>
                            {cats.map((x) => (
                                <option value={x.id}>{x.name}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Priority
                        <select
                            value={f.priority}
                            onChange={(e) =>
                                setF({ ...f, priority: e.target.value })
                            }
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="critical">Critical</option>
                        </select>
                    </label>
                    <label>
                        Description
                        <textarea
                            required
                            rows={7}
                            value={f.description}
                            onChange={(e) =>
                                setF({ ...f, description: e.target.value })
                            }
                        />
                    </label>
                    <div className="form-actions">
                        <button
                            type="button"
                            className="filter-btn"
                            onClick={done}
                        >
                            Cancel
                        </button>
                        <button className="primary-btn">Submit ticket</button>
                    </div>
                </form>
            </div>
        </Layout>
    );
}
function Equipment({ mine }: { mine: boolean }) {
    const [data, setData] = useState<any[]>([]);
    const [editing, setEditing] = useState<any | null>(null);
    const reload = () => api("/equipment").then(setData);
    useEffect(() => {
        reload();
    }, []);
    return (
        <Layout
            title={mine ? "My Equipment" : "IT Assets"}
            sub={
                mine
                    ? "Devices assigned to your account."
                    : "Full inventory, assignment, and lifecycle management."
            }
        >
            {!mine && (
                <div className="asset-summary">
                    <Stat
                        icon={Package}
                        label="Total assets"
                        value={String(data.length)}
                        tone="blue"
                    />
                    <Stat
                        icon={Users}
                        label="Assigned"
                        value={String(
                            data.filter((x) => x.status === "assigned").length,
                        )}
                        tone="green"
                    />
                    <Stat
                        icon={Archive}
                        label="Maintenance"
                        value={String(
                            data.filter((x) => x.status === "maintenance")
                                .length,
                        )}
                        tone="amber"
                    />
                </div>
            )}
            {!mine && editing && (
                <AssetForm
                    asset={editing}
                    close={() => setEditing(null)}
                    saved={() => {
                        setEditing(null);
                        reload();
                    }}
                />
            )}
            <div className="panel table-scroll">
                <table>
                    <thead>
                        <tr>
                            {[
                                "Asset ID",
                                "Device",
                                "Type",
                                "Assigned to",
                                "Status",
                                "Serial number",
                                ...(mine ? [] : ["Action"]),
                            ].map((x) => (
                                <th key={x}>{x}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((x) => (
                            <tr key={x.id}>
                                <td>
                                    <strong className="ticket-ref">
                                        {x.asset_id}
                                    </strong>
                                </td>
                                <td>{x.device_name}</td>
                                <td>{x.device_type}</td>
                                <td>{x.assigned_name || "Available"}</td>
                                <td>
                                    <Badge v={pretty(x.status)} />
                                </td>
                                <td>{x.serial_number || "—"}</td>
                                {!mine && (
                                    <td>
                                        <button
                                            className="text-btn"
                                            onClick={() => setEditing(x)}
                                        >
                                            Edit
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {!data.length && (
                    <div className="empty-state">
                        No equipment records found.
                    </div>
                )}
            </div>
        </Layout>
    );
}
function Knowledge({ staff }: { staff: boolean }) {
    const [data, setData] = useState<any[]>([]);
    const [show, setShow] = useState(false);
    const reload = () => api("/articles").then(setData);
    useEffect(() => {
        reload();
    }, []);
    return (
        <Layout
            title="Knowledge Base"
            sub="Search troubleshooting guidance before opening a request."
        >
            <div className="toolbar">
                <div className="search">
                    <Search size={17} />
                    <input placeholder="Search articles..." />
                </div>
                {staff && (
                    <button
                        className="primary-btn"
                        onClick={() => setShow(!show)}
                    >
                        <Plus size={15} /> Publish article
                    </button>
                )}
            </div>
            {show && (
                <ArticleForm
                    close={() => setShow(false)}
                    saved={() => {
                        setShow(false);
                        reload();
                    }}
                />
            )}
            <div className="article-grid">
                {data.map((x) => (
                    <article className="article-card" key={x.id}>
                        <div className="article-top">
                            <BookOpen size={18} />
                            <span>{x.category || "General"}</span>
                        </div>
                        <h3>{x.title}</h3>
                        <p>{x.summary}</p>
                        <small>
                            By {x.author} · {date(x.updated_at)}
                        </small>
                        <button className="text-btn">Read article →</button>
                    </article>
                ))}
            </div>
        </Layout>
    );
}
function UsersPage() {
    const [data, setData] = useState<any[]>([]);
    const [editing, setEditing] = useState<any | null>(null);
    const [show, setShow] = useState(false);
    const reload = () => api("/users").then(setData);
    useEffect(() => {
        reload();
    }, []);
    return (
        <Layout
            title="Users"
            sub="Manage people, roles, and department access."
        >
            <div className="toolbar">
                <button
                    className="primary-btn"
                    onClick={() => {
                        setEditing(null);
                        setShow(true);
                    }}
                >
                    <Plus size={15} /> Add user
                </button>
            </div>
            {show && (
                <UserForm
                    user={editing}
                    close={() => setShow(false)}
                    saved={() => {
                        setShow(false);
                        reload();
                    }}
                />
            )}
            <div className="panel table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((x) => (
                            <tr key={x.id}>
                                <td>
                                    <strong>{x.name}</strong>
                                </td>
                                <td>{x.email}</td>
                                <td>
                                    <Badge v={role(x.role)} />
                                </td>
                                <td>{date(x.created_at)}</td>
                                <td>
                                    <button
                                        className="text-btn"
                                        onClick={() => {
                                            setEditing(x);
                                            setShow(true);
                                        }}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}
function Reports() {
    const [d, setD] = useState<any>();
    useEffect(() => {
        api("/reports").then(setD);
    }, []);
    return (
        <Layout
            title="Reports & Analytics"
            sub="Operational performance from real ticket data."
        >
            <div className="stats-grid">
                <Stat
                    icon={ClipboardList}
                    label="Total tickets"
                    value={d ? String(d.total) : "—"}
                    tone="blue"
                />
                <Stat
                    icon={CircleHelp}
                    label="Open"
                    value={d ? String(d.open) : "—"}
                    tone="amber"
                />
                <Stat
                    icon={ShieldCheck}
                    label="Resolved"
                    value={d ? String(d.resolved) : "—"}
                    tone="green"
                />
                <Stat
                    icon={CircleHelp}
                    label="Critical"
                    value={d ? String(d.critical) : "—"}
                    tone="purple"
                />
            </div>
            <div className="report-grid">
                <div className="panel">
                    <Head title="By category" sub="Request distribution" />
                    <ul className="report-list">
                        {d?.by_category?.map((x: any) => (
                            <li>
                                <span>{x.name}</span>
                                <b>{x.total}</b>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="panel">
                    <Head title="By status" sub="Current lifecycle" />
                    <ul className="report-list">
                        {d?.by_status?.map((x: any) => (
                            <li>
                                <span>{pretty(x.status)}</span>
                                <b>{x.total}</b>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Layout>
    );
}
function SettingsPage({
    user,
    update,
}: {
    user: User;
    update: (u: User) => void;
}) {
    const [name, setName] = useState(user.name),
        [phone, setPhone] = useState(user.phone || ""),
        [message, setMessage] = useState("");
    const save = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const u = await api("/profile", {
                method: "PATCH",
                body: JSON.stringify({ name, phone }),
            });
            update(u);
            setMessage("Profile updated successfully.");
        } catch (x: any) {
            setMessage(x.message);
        }
    };
    return (
        <Layout
            title="Profile & Settings"
            sub="Manage your account information and workspace preferences."
        >
            <div className="settings-card">
                <div className="settings-title">
                    <Settings size={20} />
                    <div>
                        <h2>Profile settings</h2>
                        <p>Your profile is visible to the support team.</p>
                    </div>
                </div>
                <form onSubmit={save}>
                    <label>
                        Full name
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </label>
                    <label>
                        Email address
                        <input value={user.email} disabled />
                    </label>
                    <label>
                        Phone
                        <input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </label>
                    <div className="form-actions">
                        <button className="primary-btn">Save changes</button>
                    </div>
                    {message && <span className="success-text">{message}</span>}
                </form>
            </div>
        </Layout>
    );
}
function UserForm({
    user,
    close,
    saved,
}: {
    user: any;
    close: () => void;
    saved: () => void;
}) {
    const [f, setF] = useState({
        name: user?.name || "",
        email: user?.email || "",
        role: user?.role || "employee",
        password: "",
    });
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const body: any = { name: f.name, email: f.email, role: f.role };
            if (f.password) body.password = f.password;
            await api(user ? `/users/${user.id}` : "/users", {
                method: user ? "PATCH" : "POST",
                body: JSON.stringify(body),
            });
            saved();
        } catch (x: any) {
            setError(x.message);
        }
    };
    return (
        <div className="inline-form">
            <h3>{user ? "Edit user" : "Add user"}</h3>
            {error && <div className="error-banner">{error}</div>}
            <form onSubmit={submit}>
                <label>
                    Name
                    <input
                        required
                        value={f.name}
                        onChange={(e) => setF({ ...f, name: e.target.value })}
                    />
                </label>
                <label>
                    Email
                    <input
                        required
                        type="email"
                        value={f.email}
                        onChange={(e) => setF({ ...f, email: e.target.value })}
                    />
                </label>
                <label>
                    Role
                    <select
                        value={f.role}
                        onChange={(e) => setF({ ...f, role: e.target.value })}
                    >
                        <option value="employee">Employee</option>
                        <option value="admin">Administrator</option>
                    </select>
                </label>
                <label>
                    {user ? "New password (optional)" : "Password"}
                    <span className="password-wrap">
                        <input
                            required={!user}
                            minLength={8}
                            type={showPassword ? "text" : "password"}
                            value={f.password}
                            onChange={(e) =>
                                setF({ ...f, password: e.target.value })
                            }
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={
                                showPassword ? "Hide password" : "Show password"
                            }
                        >
                            {showPassword ? (
                                <EyeOff size={16} />
                            ) : (
                                <Eye size={16} />
                            )}
                        </button>
                    </span>
                </label>
                <div className="form-actions">
                    <button
                        type="button"
                        className="filter-btn"
                        onClick={close}
                    >
                        Cancel
                    </button>
                    <button className="primary-btn">Save user</button>
                </div>
            </form>
        </div>
    );
}
function AssetForm({
    asset,
    close,
    saved,
}: {
    asset: any;
    close: () => void;
    saved: () => void;
}) {
    const [name, setName] = useState(asset.device_name),
        [status, setStatus] = useState(asset.status);
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        await api(`/equipment/${asset.id}`, {
            method: "PATCH",
            body: JSON.stringify({ device_name: name, status }),
        });
        saved();
    };
    return (
        <div className="inline-form">
            <h3>Edit asset {asset.asset_id}</h3>
            <form onSubmit={submit}>
                <label>
                    Device name
                    <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </label>
                <label>
                    Status
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="available">Available</option>
                        <option value="assigned">Assigned</option>
                        <option value="maintenance">Under Maintenance</option>
                        <option value="retired">Retired</option>
                    </select>
                </label>
                <div className="form-actions">
                    <button
                        type="button"
                        className="filter-btn"
                        onClick={close}
                    >
                        Cancel
                    </button>
                    <button className="primary-btn">Save asset</button>
                </div>
            </form>
        </div>
    );
}
function ArticleForm({
    close,
    saved,
}: {
    close: () => void;
    saved: () => void;
}) {
    const [f, setF] = useState({
        title: "",
        category: "",
        summary: "",
        body: "",
    });
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        await api("/articles", { method: "POST", body: JSON.stringify(f) });
        saved();
    };
    return (
        <div className="inline-form">
            <h3>Publish knowledge article</h3>
            <form onSubmit={submit}>
                <label>
                    Title
                    <input
                        required
                        value={f.title}
                        onChange={(e) => setF({ ...f, title: e.target.value })}
                    />
                </label>
                <label>
                    Category
                    <input
                        value={f.category}
                        onChange={(e) =>
                            setF({ ...f, category: e.target.value })
                        }
                    />
                </label>
                <label>
                    Summary
                    <input
                        required
                        value={f.summary}
                        onChange={(e) =>
                            setF({ ...f, summary: e.target.value })
                        }
                    />
                </label>
                <label>
                    Article body
                    <textarea
                        required
                        rows={5}
                        value={f.body}
                        onChange={(e) => setF({ ...f, body: e.target.value })}
                    />
                </label>
                <div className="form-actions">
                    <button
                        type="button"
                        className="filter-btn"
                        onClick={close}
                    >
                        Cancel
                    </button>
                    <button className="primary-btn">Publish</button>
                </div>
            </form>
        </div>
    );
}
function Login({ onLogin }: { onLogin: (u: User, t: string) => void }) {
    const [email, setEmail] = useState(""),
        [password, setPassword] = useState(""),
        [showPassword, setShowPassword] = useState(false),
        [lang, setLang] = useState<Lang>(currentLang),
        [error, setError] = useState("");
    currentLang = lang;
    const fr = lang === "fr";
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const r = await api("/login", {
                method: "POST",
                body: JSON.stringify({ email, password }),
            });
            onLogin(r.user, r.token);
        } catch (x: any) {
            setError(x.message);
        }
    };
    const switchLanguage = () => {
        const next: Lang = fr ? "en" : "fr";
        currentLang = next;
        localStorage.setItem("md_lang", next);
        setLang(next);
    };
    return (
        <div className="login-screen">
            <div className="login-card">
                <button
                    className="language-toggle"
                    type="button"
                    onClick={switchLanguage}
                >
                    {fr ? "English" : "Français"}
                </button>
                <div className="login-brand">
                    <div className="brand-mark">
                        <LifeBuoy size={22} />
                    </div>
                    <div>
                        <strong>MD HelpDesk</strong>
                        <small>
                            {fr
                                ? "Service informatique interne"
                                : "Internal IT Service Desk"}
                        </small>
                    </div>
                </div>
                <h1>{fr ? "Bon retour" : "Welcome back"}</h1>
                <p>
                    {fr
                        ? "Connectez-vous pour gérer votre espace de support informatique."
                        : "Sign in to manage your IT support workspace."}
                </p>
                {error && <div className="error-banner">{error}</div>}
                <form onSubmit={submit} autoComplete="off">
                    <label>
                        {fr ? "Adresse e-mail" : "Email address"}
                        <input
                            type="email"
                            autoComplete="off"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>
                    <label>
                        {fr ? "Mot de passe" : "Password"}
                        <span className="password-wrap">
                            <input
                                type={showPassword ? "text" : "password"}
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword
                                        ? "Masquer le mot de passe"
                                        : "Afficher le mot de passe"
                                }
                            >
                                {showPassword ? (
                                    <EyeOff size={16} />
                                ) : (
                                    <Eye size={16} />
                                )}
                            </button>
                        </span>
                    </label>
                    <button className="primary-btn login-btn">
                        {fr ? "Se connecter" : "Sign in"}
                    </button>
                </form>
            </div>
        </div>
    );
}
function AppWithLanguage() {
    // Do not automatically enter the last account when the app is opened.
    const [user, setUser] = useState<User | null>(null);
    const [active, setActive] = useState("Dashboard");
    const [loading, setLoading] = useState(false);
    const [mobile, setMobile] = useState(false);
    const [language, setLanguage] = useState<Lang>(currentLang);
    const saveUser = (u: User) => {
        localStorage.setItem("md_user", JSON.stringify(u));
        setUser(u);
    };
    const login = (u: User, t: string) => {
        localStorage.setItem("md_token", t);
        saveUser(u);
        setLoading(false);
    };
    const logout = async () => {
        try {
            await api("/logout", { method: "POST" });
        } catch {}
        localStorage.removeItem("md_user");
        localStorage.removeItem("md_token");
        setUser(null);
    };
    const switchLanguage = () => {
        const next: Lang = language === "en" ? "fr" : "en";
        currentLang = next;
        localStorage.setItem("md_lang", next);
        setLanguage(next);
    };
    useEffect(() => {
        if (user)
            api("/me")
                .then(saveUser)
                .catch(logout)
                .finally(() => setLoading(false));
    }, []);
    if (!user && !loading) return <Login onLogin={login} />;
    if (loading)
        return (
            <div className="loading-screen">
                <LifeBuoy />
                <span>Loading MD HelpDesk…</span>
            </div>
        );
    const allowed = nav.filter(
        ([, , p]) =>
            p === "all" ||
            (p === "staff" && user.role === "admin") ||
            (p === "employee" && user.role === "employee"),
    );
    return (
        <div className="app-shell">
            <aside className={"sidebar " + (mobile ? "mobile-open" : "")}>
                <div className="brand">
                    <div className="brand-mark">
                        <LifeBuoy size={20} />
                    </div>
                    <div>
                        <strong>MD HelpDesk</strong>
                        <small>{T("Internal IT Service Desk")}</small>
                    </div>
                    <button
                        className="icon-btn close-nav"
                        onClick={() => setMobile(false)}
                    >
                        <X size={18} />
                    </button>
                </div>
                <div className="workspace-label">{T("Workspace")}</div>
                <nav>
                    {allowed.map(([label, Icon]) => (
                        <button
                            key={label}
                            className={
                                "nav-item " + (active === label ? "active" : "")
                            }
                            onClick={() => {
                                setActive(label);
                                setMobile(false);
                            }}
                        >
                            <Icon size={18} />
                            <span>{T(label)}</span>
                        </button>
                    ))}
                </nav>
                <div className="sidebar-bottom">
                    <div className="status-card">
                        <i className="status-dot" />
                        <div>
                            <strong>{T("All systems operational")}</strong>
                            <small>{T("Last checked just now")}</small>
                        </div>
                    </div>
                    <div className="user-mini">
                        <div className="avatar">{initials(user.name)}</div>
                        <div>
                            <strong>{user.name}</strong>
                            <small>{T(role(user.role))}</small>
                        </div>
                        <button
                            className="icon-btn"
                            onClick={() => setActive("Profile & Settings")}
                            title={T("Profile & Settings")}
                        >
                            <Settings size={15} />
                        </button>
                        <button
                            className="icon-btn"
                            onClick={logout}
                            title="Log out"
                        >
                            <LogOut size={15} />
                        </button>
                    </div>
                </div>
            </aside>
            <main className="main">
                <header className="topbar">
                    <button
                        className="icon-btn menu-btn"
                        onClick={() => setMobile(true)}
                    >
                        <Menu size={21} />
                    </button>
                    <div className="breadcrumb">
                        <span>{T("Workspace")}</span>
                        <b>/</b>
                        <strong>{T(active)}</strong>
                    </div>
                    <div className="top-actions">
                        <button
                            className="language-toggle app-language"
                            type="button"
                            onClick={switchLanguage}
                        >
                            {language === "en" ? "Français" : "English"}
                        </button>
                        <Bell size={19} />
                        <button
                            className="top-user"
                            onClick={() => setActive("Profile & Settings")}
                        >
                            <div className="avatar small">
                                {initials(user.name)}
                            </div>
                            <span>{user.name}</span>
                        </button>
                        <button
                            className="icon-btn"
                            onClick={logout}
                            title="Log out"
                        >
                            <LogOut size={15} />
                        </button>
                    </div>
                </header>
                <div className="content">
                    <Page
                        active={active}
                        user={user}
                        go={setActive}
                        update={saveUser}
                    />
                </div>
            </main>
        </div>
    );
}
createRoot(document.getElementById("app")!).render(<AppWithLanguage />);

function TicketsExperience({
    dashboard,
    go,
    staff,
}: {
    dashboard: boolean;
    go: (x: string) => void;
    staff: boolean;
}) {
    const [data, setData] = useState<Ticket[]>([]);
    const [q, setQ] = useState("");
    const [selected, setSelected] = useState<Ticket | null>(null);
    const reload = () => api("/tickets").then((x) => setData(x.data || []));
    useEffect(() => {
        reload();
    }, []);
    const visible = data.filter((x) =>
        `${x.reference} ${x.title} ${x.requester}`
            .toLowerCase()
            .includes(q.toLowerCase()),
    );
    const open = data.filter((x) => x.status !== "resolved").length;
    return (
        <Layout
            title={dashboard ? "Dashboard" : "Tickets"}
            sub={
                dashboard
                    ? "Track your service desk activity and support requests."
                    : "Search, review, and manage authorized support requests."
            }
        >
            <div className="page-head-actions">
                <button
                    className="primary-btn"
                    onClick={() => go("Create Ticket")}
                >
                    <Plus size={17} /> New ticket
                </button>
            </div>
            {dashboard && (
                <div className="stats-grid">
                    <Stat
                        icon={ClipboardList}
                        label="Visible tickets"
                        value={String(data.length)}
                        tone="blue"
                    />
                    <Stat
                        icon={CircleHelp}
                        label="Open"
                        value={String(
                            data.filter((x) => x.status === "open").length,
                        )}
                        tone="red"
                    />
                    <Stat
                        icon={Headphones}
                        label="In Progress"
                        value={String(
                            data.filter((x) => x.status === "in_progress")
                                .length,
                        )}
                        tone="amber"
                    />
                    <Stat
                        icon={ShieldCheck}
                        label="Resolved"
                        value={String(
                            data.filter((x) => x.status === "resolved").length,
                        )}
                        tone="green"
                    />
                </div>
            )}
            <div className="panel tickets-panel">
                <Head
                    title="Ticket queue"
                    sub="Click any ticket to view details and current status."
                />
                <div className="toolbar">
                    <div className="search">
                        <Search size={17} />
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search tickets..."
                        />
                    </div>
                </div>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                {[
                                    "Reference",
                                    "Requester",
                                    "Category",
                                    "Priority",
                                    "Status",
                                    "Assignee",
                                    "Updated",
                                ].map((x) => (
                                    <th key={x}>{x}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((x) => (
                                <tr
                                    className="clickable-row"
                                    key={x.id}
                                    onClick={() => setSelected(x)}
                                >
                                    <td>
                                        <strong className="ticket-ref">
                                            {x.reference}
                                        </strong>
                                        <span className="ticket-title">
                                            {x.title}
                                        </span>
                                    </td>
                                    <td>{x.requester}</td>
                                    <td>{x.category}</td>
                                    <td>
                                        <Badge v={pretty(x.priority)} />
                                    </td>
                                    <td>
                                        <Badge v={pretty(x.status)} />
                                    </td>
                                    <td>{x.assignee || "Unassigned"}</td>
                                    <td className="muted">
                                        {date(x.updated_at)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!visible.length && (
                        <div className="empty-state">No tickets found.</div>
                    )}
                </div>
            </div>
            {selected && (
                <TicketDetail
                    ticket={selected}
                    staff={staff}
                    close={() => setSelected(null)}
                    saved={() => {
                        setSelected(null);
                        reload();
                    }}
                />
            )}
        </Layout>
    );
}
function TicketDetail({
    ticket,
    staff,
    close,
    saved,
}: {
    ticket: Ticket;
    staff: boolean;
    close: () => void;
    saved: () => void;
}) {
    const [full, setFull] = useState(ticket);
    const [status, setStatus] = useState(ticket.status);
    const [priority, setPriority] = useState(ticket.priority);
    const [assignee, setAssignee] = useState(ticket.assignee_id || "");
    const [users, setUsers] = useState<any[]>([]);
    const [busy, setBusy] = useState(false);
    useEffect(() => {
        api("/tickets/" + ticket.id)
            .then((x) => {
                const v = x.data || x;
                setFull(v);
                setStatus(v.status);
                setPriority(v.priority);
                setAssignee(v.assignee_id || "");
            })
            .catch(() => {});
        if (staff)
            api("/users")
                .then((x) =>
                    setUsers(
                        (x.data || x).filter((u: any) => u.role === "admin"),
                    ),
                )
                .catch(() => {});
    }, [ticket.id, staff]);
    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setBusy(true);
        try {
            await api("/tickets/" + ticket.id, {
                method: "PATCH",
                body: JSON.stringify({
                    status,
                    priority,
                    assignee_id: assignee || null,
                }),
            });
            saved();
        } finally {
            setBusy(false);
        }
    };
    return (
        <div className="detail-backdrop" onClick={close}>
            <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
                <div className="detail-modal-head">
                    <div>
                        <span className="ticket-ref">{full.reference}</span>
                        <h2>{full.title}</h2>
                    </div>
                    <button className="icon-btn" onClick={close}>
                        <X size={20} />
                    </button>
                </div>
                <div className="detail-meta">
                    <span>Requester: {full.requester}</span>
                    <span>Category: {full.category || "General"}</span>
                    <span>Updated: {date(full.updated_at)}</span>
                </div>
                <p className="detail-body">
                    {full.description || "No description provided."}
                </p>
                {staff ? (
                    <form className="detail-form" onSubmit={submit}>
                        <label>
                            Status
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                {["open", "in_progress", "resolved"].map(
                                    (v) => (
                                        <option key={v} value={v}>
                                            {pretty(v)}
                                        </option>
                                    ),
                                )}
                            </select>
                        </label>
                        <label>
                            Priority
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                            >
                                {["low", "medium", "high", "critical"].map(
                                    (v) => (
                                        <option key={v} value={v}>
                                            {pretty(v)}
                                        </option>
                                    ),
                                )}
                            </select>
                        </label>
                        <label className="full-field">
                            Assignee
                            <select
                                value={assignee}
                                onChange={(e) => setAssignee(e.target.value)}
                            >
                                <option value="">Unassigned</option>
                                {users.map((u) => (
                                    <option key={u.id} value={u.id}>
                                        {u.name} ({role(u.role)})
                                    </option>
                                ))}
                            </select>
                        </label>
                        <div className="form-actions">
                            <button
                                type="button"
                                className="filter-btn"
                                onClick={close}
                            >
                                Cancel
                            </button>
                            <button className="primary-btn" disabled={busy}>
                                {busy ? "Saving..." : "Save ticket"}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="detail-status">
                        <strong>Status</strong>
                        <Badge v={pretty(full.status)} />
                        <p>
                            Support staff will update this ticket as they work
                            on it.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
function KnowledgeExperience({ staff }: { staff: boolean }) {
    const [data, setData] = useState<any[]>([]);
    const [show, setShow] = useState(false);
    const [selected, setSelected] = useState<any | null>(null);
    const reload = () => api("/articles").then(setData);
    useEffect(() => {
        reload();
    }, []);
    return (
        <Layout
            title="Knowledge Base"
            sub="Search troubleshooting guidance before opening a request."
        >
            <div className="toolbar">
                <div className="search">
                    <Search size={17} />
                    <input placeholder="Search articles..." />
                </div>
                {staff && (
                    <button
                        className="primary-btn"
                        onClick={() => setShow(!show)}
                    >
                        <Plus size={15} /> Publish article
                    </button>
                )}
            </div>
            {show && (
                <ArticleForm
                    close={() => setShow(false)}
                    saved={() => {
                        setShow(false);
                        reload();
                    }}
                />
            )}
            <div className="article-grid">
                {data.map((x) => (
                    <article className="article-card" key={x.id}>
                        <div className="article-top">
                            <BookOpen size={18} />
                            <span>{x.category || "General"}</span>
                        </div>
                        <h3>{x.title}</h3>
                        <p>{x.summary}</p>
                        <small>
                            By {x.author} · {date(x.updated_at)}
                        </small>
                        <button
                            className="text-btn"
                            onClick={() => setSelected(x)}
                        >
                            Read article →
                        </button>
                    </article>
                ))}
            </div>
            {selected && (
                <ArticleReader
                    article={selected}
                    close={() => setSelected(null)}
                />
            )}
        </Layout>
    );
}
function ArticleReader({
    article,
    close,
}: {
    article: any;
    close: () => void;
}) {
    return (
        <div className="detail-backdrop" onClick={close}>
            <article
                className="detail-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="detail-modal-head">
                    <div>
                        <span className="article-label">
                            {article.category || "General"}
                        </span>
                        <h2>{article.title}</h2>
                    </div>
                    <button className="icon-btn" onClick={close}>
                        <X size={20} />
                    </button>
                </div>
                <div className="detail-meta">
                    <span>By {article.author || "MD HelpDesk"}</span>
                    <span>Updated: {date(article.updated_at)}</span>
                </div>
                <p className="detail-summary">{article.summary}</p>
                <div className="detail-body">
                    {article.body ||
                        "This article has no additional content yet."}
                </div>
                <div className="form-actions">
                    <button className="primary-btn" onClick={close}>
                        Close article
                    </button>
                </div>
            </article>
        </div>
    );
}
