import React, { useMemo, useState } from "react";

const auditData = [
  {
    id: 1,
    user: "Vinay",
    role: "Admin",
    action: "LOGIN",
    module: "Authentication",
    resource: "Admin Portal",
    status: "Success",
    severity: "Low",
    ip: "192.168.1.10",
    location: "Tadepalle, IN",
    timestamp: "2026-03-28 09:10 AM",
    details: "Successful login from known device."
  },
  {
    id: 2,
    user: "Yuvateja",
    role: "Auditor",
    action: "EXPORT",
    module: "Reports",
    resource: "Audit Report Q1",
    status: "Warning",
    severity: "Medium",
    ip: "192.168.1.22",
    location: "Vijayawada, IN",
    timestamp: "2026-03-28 09:25 AM",
    details: "Large report export triggered."
  },
  {
    id: 3,
    user: "Harsha",
    role: "Manager",
    action: "UPDATE",
    module: "Users",
    resource: "User Permissions",
    status: "Success",
    severity: "Medium",
    ip: "10.0.0.18",
    location: "Hyderabad, IN",
    timestamp: "2026-03-28 09:40 AM",
    details: "Changed access level for 2 users."
  },
  {
    id: 4,
    user: "Manoj",
    role: "Service",
    action: "DELETE",
    module: "Logs",
    resource: "Archived Session Logs",
    status: "Critical",
    severity: "High",
    ip: "127.0.0.1",
    location: "Server",
    timestamp: "2026-03-28 10:00 AM",
    details: "Retention cleanup removed expired logs."
  },
  {
    id: 5,
    user: "Kiran",
    role: "User",
    action: "FAILED_LOGIN",
    module: "Authentication",
    resource: "Client App",
    status: "Failed",
    severity: "High",
    ip: "172.16.0.30",
    location: "Chennai, IN",
    timestamp: "2026-03-28 10:15 AM",
    details: "Multiple failed login attempts detected."
  },
  {
    id: 6,
    user: "Priya",
    role: "Admin",
    action: "CREATE",
    module: "Projects",
    resource: "Compliance Workspace",
    status: "Success",
    severity: "Low",
    ip: "10.0.0.44",
    location: "Bengaluru, IN",
    timestamp: "2026-03-28 10:30 AM",
    details: "Created new audit workspace."
  }
];

const userAccessData = [
  { id: 1, name: "Vinay", role: "Admin", department: "Security", access: "Full Access", status: "Active" },
  { id: 2, name: "Yuvateja", role: "Auditor", department: "Compliance", access: "Read Only", status: "Active" },
  { id: 3, name: "Harsha", role: "Manager", department: "Operations", access: "Limited Access", status: "Active" },
  { id: 4, name: "Kiran", role: "User", department: "Support", access: "Basic Access", status: "Suspended" }
];

const alertsData = [
  { id: 1, title: "Multiple failed logins", priority: "High", source: "Authentication", time: "10:15 AM", status: "Open" },
  { id: 2, title: "Large data export detected", priority: "Medium", source: "Reports", time: "09:25 AM", status: "Investigating" },
  { id: 3, title: "Retention cleanup completed", priority: "Low", source: "System", time: "10:00 AM", status: "Closed" }
];

const reportsData = [
  { id: 1, report: "Daily Login Summary", owner: "System", created: "2026-03-28", format: "PDF" },
  { id: 2, report: "Weekly Audit Activity", owner: "Admin", created: "2026-03-27", format: "CSV" },
  { id: 3, report: "Permission Change Report", owner: "Compliance Team", created: "2026-03-26", format: "XLSX" }
];

const getBadgeColor = (value) => {
  switch (value) {
    case "Success":
    case "Active":
    case "Closed":
      return "#d1fae5";
    case "Warning":
    case "Medium":
    case "Investigating":
      return "#fef3c7";
    case "Critical":
    case "Failed":
    case "High":
    case "Suspended":
      return "#fee2e2";
    default:
      return "#e5e7eb";
  }
};

const getTextColor = (value) => {
  switch (value) {
    case "Success":
    case "Active":
    case "Closed":
      return "#065f46";
    case "Warning":
    case "Medium":
    case "Investigating":
      return "#92400e";
    case "Critical":
    case "Failed":
    case "High":
    case "Suspended":
      return "#991b1b";
    default:
      return "#374151";
  }
};

const SidebarButton = ({ label, activePage, setActivePage }) => (
  <button
    onClick={() => setActivePage(label)}
    style={{
      ...styles.navItem,
      ...(activePage === label ? styles.activeNavItem : {})
    }}
  >
    {label}
  </button>
);

const DashboardHome = ({ setActivePage }) => {
  const totalLogs = auditData.length;
  const failedEvents = auditData.filter(
    (log) => log.status === "Failed" || log.status === "Critical"
  ).length;
  const successfulEvents = auditData.filter((log) => log.status === "Success").length;
  const openAlerts = alertsData.filter((alert) => alert.status !== "Closed").length;

  return (
    <>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Audit Dashboard</h1>
          <p style={styles.subtitle}>
            Monitor system activity, user access, and security events.
          </p>
        </div>
      </div>

      <section style={styles.kpiGrid}>
        <div style={styles.card}>
          <p style={styles.cardLabel}>Total Events</p>
          <h2 style={styles.cardValue}>{totalLogs}</h2>
        </div>
        <div style={styles.card}>
          <p style={styles.cardLabel}>Successful Events</p>
          <h2 style={styles.cardValue}>{successfulEvents}</h2>
        </div>
        <div style={styles.card}>
          <p style={styles.cardLabel}>Failed / Critical</p>
          <h2 style={styles.cardValue}>{failedEvents}</h2>
        </div>
        <div style={styles.card}>
          <p style={styles.cardLabel}>Open Alerts</p>
          <h2 style={styles.cardValue}>{openAlerts}</h2>
        </div>
      </section>

      <section style={styles.quickLinks}>
        <button style={styles.quickButton} onClick={() => setActivePage("Activity Logs")}>
          Go to Activity Logs
        </button>
        <button style={styles.quickButton} onClick={() => setActivePage("User Access")}>
          Manage User Access
        </button>
        <button style={styles.quickButton} onClick={() => setActivePage("Alerts")}>
          View Alerts
        </button>
        <button style={styles.quickButton} onClick={() => setActivePage("Reports")}>
          Open Reports
        </button>
      </section>
    </>
  );
};

const ActivityLogsPage = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [actionFilter, setActionFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState(null);

  const filteredLogs = useMemo(() => {
    return auditData.filter((log) => {
      const matchesSearch =
        log.user.toLowerCase().includes(search.toLowerCase()) ||
        log.action.toLowerCase().includes(search.toLowerCase()) ||
        log.module.toLowerCase().includes(search.toLowerCase()) ||
        log.resource.toLowerCase().includes(search.toLowerCase()) ||
        log.ip.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === "All" || log.status === statusFilter;
      const matchesAction = actionFilter === "All" || log.action === actionFilter;

      return matchesSearch && matchesStatus && matchesAction;
    });
  }, [search, statusFilter, actionFilter]);

  return (
    <>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Activity Logs</h1>
          <p style={styles.subtitle}>Search and review all audit events.</p>
        </div>
      </div>

      <section style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search by user, action, module, resource, IP..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Status</option>
          <option value="Success">Success</option>
          <option value="Warning">Warning</option>
          <option value="Failed">Failed</option>
          <option value="Critical">Critical</option>
        </select>

        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Actions</option>
          <option value="LOGIN">LOGIN</option>
          <option value="FAILED_LOGIN">FAILED_LOGIN</option>
          <option value="CREATE">CREATE</option>
          <option value="UPDATE">UPDATE</option>
          <option value="DELETE">DELETE</option>
          <option value="EXPORT">EXPORT</option>
        </select>
      </section>

      <section style={styles.tableSection}>
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>User</th>
                <th style={styles.th}>Action</th>
                <th style={styles.th}>Module</th>
                <th style={styles.th}>Resource</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>IP</th>
                <th style={styles.th}>Timestamp</th>
                <th style={styles.th}>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} style={styles.tr}>
                  <td style={styles.td}>
                    <strong>{log.user}</strong>
                    <div style={styles.metaText}>{log.role}</div>
                  </td>
                  <td style={styles.td}>{log.action}</td>
                  <td style={styles.td}>{log.module}</td>
                  <td style={styles.td}>{log.resource}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.badge,
                        backgroundColor: getBadgeColor(log.status),
                        color: getTextColor(log.status)
                      }}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td style={styles.td}>{log.ip}</td>
                  <td style={styles.td}>{log.timestamp}</td>
                  <td style={styles.td}>
                    <button style={styles.viewBtn} onClick={() => setSelectedLog(log)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div style={styles.emptyState}>No audit records found.</div>
          )}
        </div>
      </section>

      {selectedLog && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3>Audit Event Details</h3>
              <button onClick={() => setSelectedLog(null)} style={styles.closeBtn}>
                ✕
              </button>
            </div>
            <div style={styles.modalBody}>
              <p><strong>User:</strong> {selectedLog.user}</p>
              <p><strong>Role:</strong> {selectedLog.role}</p>
              <p><strong>Action:</strong> {selectedLog.action}</p>
              <p><strong>Module:</strong> {selectedLog.module}</p>
              <p><strong>Resource:</strong> {selectedLog.resource}</p>
              <p><strong>Status:</strong> {selectedLog.status}</p>
              <p><strong>Severity:</strong> {selectedLog.severity}</p>
              <p><strong>IP:</strong> {selectedLog.ip}</p>
              <p><strong>Location:</strong> {selectedLog.location}</p>
              <p><strong>Timestamp:</strong> {selectedLog.timestamp}</p>
              <p><strong>Description:</strong> {selectedLog.details}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};



const ReportsPage = () => {
  return (
    <>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Reports</h1>
          <p style={styles.subtitle}>Download and manage compliance reports.</p>
        </div>
      </div>

      <section style={styles.gridCards}>
        {reportsData.map((item) => (
          <div key={item.id} style={styles.card}>
            <p style={styles.cardLabel}>{item.report}</p>
            <h3 style={styles.reportTitle}>{item.format}</h3>
            <p style={styles.metaText}>Owner: {item.owner}</p>
            <p style={styles.metaText}>Created: {item.created}</p>
            <button style={styles.quickButton}>Download</button>
          </div>
        ))}
      </section>
    </>
  );
};

const SettingsPage = () => {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [logRetention, setLogRetention] = useState("90 Days");

  return (
    <>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Settings</h1>
          <p style={styles.subtitle}>Update notification and retention preferences.</p>
        </div>
      </div>

      <section style={styles.settingsBox}>
        <div style={styles.settingRow}>
          <div>
            <h3 style={styles.settingTitle}>Email Alerts</h3>
            <p style={styles.settingText}>Receive notifications for risky audit events.</p>
          </div>
          <button
            style={styles.toggleBtn}
            onClick={() => setEmailAlerts(!emailAlerts)}
          >
            {emailAlerts ? "Enabled" : "Disabled"}
          </button>
        </div>

        <div style={styles.settingRow}>
          <div>
            <h3 style={styles.settingTitle}>Dark Mode</h3>
            <p style={styles.settingText}>Switch the dashboard theme preference.</p>
          </div>
          <button
            style={styles.toggleBtn}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "On" : "Off"}
          </button>
        </div>

        <div style={styles.settingRow}>
          <div>
            <h3 style={styles.settingTitle}>Log Retention</h3>
            <p style={styles.settingText}>Define how long audit records are stored.</p>
          </div>
          <select
            value={logRetention}
            onChange={(e) => setLogRetention(e.target.value)}
            style={styles.select}
          >
            <option>30 Days</option>
            <option>90 Days</option>
            <option>180 Days</option>
            <option>1 Year</option>
          </select>
        </div>
      </section>
    </>
  );
};

const ActivityLogDashboard = () => {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <DashboardHome setActivePage={setActivePage} />;
      case "Activity Logs":
        return <ActivityLogsPage />;
      case "User Access":
        return <UserAccessPage />;
      case "Alerts":
        return <AlertsPage />;
      case "Reports":
        return <ReportsPage />;
      case "Settings":
        return <SettingsPage />;
      default:
        return <DashboardHome setActivePage={setActivePage} />;
    }
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>AuditTrail</h2>

        <nav style={styles.nav}>
          <SidebarButton label="Dashboard" activePage={activePage} setActivePage={setActivePage} />
          <SidebarButton label="Activity Logs" activePage={activePage} setActivePage={setActivePage} />
         
          <SidebarButton label="Reports" activePage={activePage} setActivePage={setActivePage} />
          <SidebarButton label="Settings" activePage={activePage} setActivePage={setActivePage} />
        </nav>
      </aside>

      <main style={styles.main}>{renderPage()}</main>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f4f7fb",
    fontFamily: "Arial, sans-serif"
  },
  sidebar: {
    width: "240px",
    backgroundColor: "#111827",
    color: "#fff",
    padding: "24px 16px"
  },
  logo: {
    marginBottom: "32px",
    fontSize: "22px"
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  navItem: {
    background: "transparent",
    border: "none",
    color: "#d1d5db",
    textAlign: "left",
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px"
  },
  activeNavItem: {
    backgroundColor: "#2563eb",
    color: "#ffffff"
  },
  main: {
    flex: 1,
    padding: "24px"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "12px"
  },
  title: {
    margin: 0,
    fontSize: "28px",
    color: "#111827"
  },
  subtitle: {
    marginTop: "6px",
    color: "#6b7280"
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    marginBottom: "24px"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
  },
  cardLabel: {
    color: "#6b7280",
    marginBottom: "10px"
  },
  cardValue: {
    margin: 0,
    color: "#111827"
  },
  quickLinks: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap"
  },
  quickButton: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  filterBar: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "24px"
  },
  searchInput: {
    flex: 1,
    minWidth: "260px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db"
  },
  select: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    minWidth: "160px"
  },
  tableSection: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
  },
  tableWrapper: {
    overflowX: "auto"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    textAlign: "left",
    padding: "12px",
    backgroundColor: "#f9fafb",
    color: "#374151",
    fontSize: "14px",
    borderBottom: "1px solid #e5e7eb"
  },
  tr: {
    borderBottom: "1px solid #e5e7eb"
  },
  td: {
    padding: "12px",
    color: "#111827",
    fontSize: "14px"
  },
  badge: {
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 600
  },
  metaText: {
    fontSize: "12px",
    color: "#6b7280",
    marginTop: "4px"
  },
  viewBtn: {
    backgroundColor: "#e0e7ff",
    color: "#3730a3",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  gridCards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px"
  },
  alertCard: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
  },
  alertTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    marginBottom: "12px"
  },
  alertTitle: {
    fontSize: "18px",
    color: "#111827",
    margin: 0
  },
  alertMeta: {
    color: "#4b5563",
    marginBottom: "8px"
  },
  reportTitle: {
    margin: "0 0 8px 0",
    color: "#111827"
  },
  settingsBox: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "18px"
  },
  settingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    paddingBottom: "12px",
    borderBottom: "1px solid #e5e7eb"
  },
  settingTitle: {
    margin: 0,
    color: "#111827",
    fontSize: "18px"
  },
  settingText: {
    marginTop: "6px",
    color: "#6b7280"
  },
  toggleBtn: {
    backgroundColor: "#111827",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  emptyState: {
    textAlign: "center",
    padding: "20px",
    color: "#6b7280"
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px"
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "520px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderBottom: "1px solid #e5e7eb"
  },
  modalBody: {
    padding: "20px",
    color: "#374151",
    lineHeight: 1.8
  },
  closeBtn: {
    border: "none",
    background: "transparent",
    fontSize: "18px",
    cursor: "pointer"
  }
};

export default ActivityLogDashboard;