import Link from "next/link";
import { CreditCard, FileText } from "lucide-react";
import { envVariables } from "@/lib/env";
import { getMyPayments } from "@/services/payment/getMyPayments";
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

interface Payment {
  id: string;
  status: string;
  amount: number;
  createdAt?: string;
  booking?: { listing?: { title?: string } };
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

export default async function TouristPaymentsPage() {
  const res = (await getMyPayments().catch(() => ({ data: [] }))) as {
    data?: Payment[];
  };
  const payments = res?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Traveler Portal
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Payments & Receipts
          </h1>
          <p className="text-sm text-muted-foreground">
            View transaction history and download official PDF receipts.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/dashboard/tourist/bookings">View My Trips</Link>
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-xs overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead>Tour Booking</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Receipt</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.length > 0 ? (
              payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium text-foreground">
                    {p.booking?.listing?.title || "Tour Booking"}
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
                  <TableCell className="text-right">
                    {p.status === "PAID" ? (
                      <Button asChild variant="outline" size="sm" className="h-8 gap-1.5">
                        <a
                          href={`${envVariables.BASE_API_URL}/payments/${p.id}/receipt`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Download Receipt
                        </a>
                      </Button>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-36 text-center">
                  <CreditCard className="mx-auto h-8 w-8 text-muted-foreground/40" />
                  <p className="mt-2 text-sm font-medium text-foreground">
                    No payments yet
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Paid tour bookings and receipts will appear here.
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
