import { createFileRoute } from "@tanstack/react-router";
import LedgerOverviewPage from "@/features/reports/overview";
import { ledgerFilterLoaderDeps } from "@/common/lib/ledger-search-params";
import { createLedgerHead } from "@/common/lib/seo/ledger-head";
import { retainReportConversion } from "@/features/reports/lib/report-conversion";
import { overviewLoader } from "@/features/reports/overview/loader";
import { overviewSearchSchema } from "@/features/reports/overview/search";

export const Route = createFileRoute("/ledger/$ledgerOwner/$ledgerName/")({
  component: LedgerOverviewPage,
  validateSearch: (search) => overviewSearchSchema.parse(search),
  search: { middlewares: [retainReportConversion] },
  loaderDeps: ({ search }) => ({
    ...ledgerFilterLoaderDeps(search),
    month: search.month,
    conversion: search.conversion,
  }),
  loader: overviewLoader,
  head: (args) => createLedgerHead(args, "ledgerOverview"),
});
