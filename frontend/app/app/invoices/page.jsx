import React, { Suspense } from "react";
import Invoices from "@/components/Invoices";

export default function InvoicesPage() {
  return (
    <Suspense fallback={null}>
      <Invoices />
    </Suspense>
  );
}
