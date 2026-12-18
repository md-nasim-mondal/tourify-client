import { CreditCard, FileText } from "lucide-react";
import { envVariables } from "@/lib/env";
import { serverFetch } from "@/lib/server-fetch";
import { releasePayout, refundPayment } from "@/services/payment/payment.service";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

interface AdminPayment {
  id: string;
  amount: number;
  status: string;
  payoutStatus?: string;
  paymentGatewayData?: { receiptUrl?: string } | null;
  booking?: {
    listing?: { title?: string };
    tourist?: { name?: string };
  };
}

function getPaymentBadgeClass(status: string) {
  switch (status) {
    case "PAID":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "PENDING":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "REFUNDED":
      return "bg-slate-100 text-slate-700 border-slate-300";
    default:
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
}

export default async function AdminPaymentsPage() {
  const res = await serverFetch.get("/payments?limit=200", { cache: "no-store" });
  const json = res.ok ? await res.json().catch(() => null) : null;
  const payments: AdminPayment[] = json?.data || [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Admin Console
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Payments & Refunds
        </h1>
        <p className="text-sm text-muted-foreground">
          Monitor Stripe transactions, issue refunds, and release guide payouts.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-xs overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead>Tour</TableHead>
              <TableHead>Traveler</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Payout</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.length > 0 ? (
              payments.map((p) => {
                const receiptUrl =
                  p.paymentGatewayData?.receiptUrl ||
                  `${envVariables.BASE_API_URL}/payments/${p.id}/receipt`;
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium text-foreground">
                      {p.booking?.listing?.title || "Tour Booking"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {p.booking?.tourist?.name || "Traveler"}
                    </TableCell>
                    <TableCell className="font-semibold tabular-nums">
                      ${Number(p.amount || 0).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`text-[11px] font-medium ${getPaymentBadgeClass(p.status)}`}
                      >
                        {p.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[11px] font-medium">
                        {p.payoutStatus || "PENDING"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex flex-wrap items-center justify-end gap-2">
                        {p.status === "PAID" && (
                          <Button asChild variant="outline" size="sm" className="h-8 gap-1.5">
                            <a href={receiptUrl} target="_blank" rel="noreferrer">
                              <FileText className="h-3.5 w-3.5" />
                              Receipt
                            </a>
                          </Button>
                        )}
                        {p.status === "PAID" && (
                          <form action={refundPayment}>
                            <input type="hidden" name="paymentId" value={p.id} />
                            <input type="hidden" name="reason" value="Admin issued refund" />
                            <Button type="submit" variant="destructive" size="sm" className="h-8">
                              Refund
                            </Button>
                          </form>
                        )}
                        {p.status === "PAID" && p.payoutStatus !== "RELEASED" && (
                          <form action={releasePayout}>
                            <input type="hidden" name="paymentId" value={p.id} />
                            <Button type="submit" size="sm" className="h-8">
                              Release Payout
                            </Button>
                          </form>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-36 text-center">
                  <CreditCard className="mx-auto h-8 w-8 text-muted-foreground/40" />
                  <p className="mt-2 text-sm font-medium text-foreground">
                    No payments recorded
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Completed checkout sessions will appear here.
                  </p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
