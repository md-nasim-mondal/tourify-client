export const dynamic = "force-dynamic";

import { serverFetch } from "@/lib/server-fetch";
import { Badge } from "@/components/ui/badge";

interface AuditLogEntry {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  actorId: string | null;
  createdAt: string;
  metadata?: Record<string, unknown> | null;
}

export default async function AdminAuditLogsPage() {
  const res = await serverFetch.get("/meta/audit-logs?limit=100", {
    cache: "no-store",
  });
  const json = await res.json();
  const logs: AuditLogEntry[] = json?.data || [];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security &amp; Audit Logs</h1>
        <p className="text-muted-foreground mt-1">
          Immutable log of sensitive administrative, moderation, and refund events.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
        {logs.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">No audit events recorded yet.</p>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-xs">
                    {log.action}
                  </Badge>
                  <span className="text-xs text-slate-500">
                    {log.entityType} · {log.entityId}
                  </span>
                </div>
                {log.metadata && (
                  <p className="text-xs text-slate-600 font-mono">
                    {JSON.stringify(log.metadata)}
                  </p>
                )}
              </div>
              <div className="text-xs text-slate-500 shrink-0">
                {new Date(log.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
