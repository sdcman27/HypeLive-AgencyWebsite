import { Button } from "@/components/ui/button";
import { InvoiceCard } from "@/components/elements/invoices/InvoiceCard";
import { RightIcon } from "@/components/assets";

const invoices = [
  { id: "23456", date: "1/15/2025" },
  { id: "57842", date: "2/15/2025" },
  { id: "79865", date: "3/15/2025" },
  { id: "23568", date: "4/15/2025" },
  { id: "98765", date: "5/15/2025" },
  { id: "12345", date: "6/15/2025" },
];

const invoiceItems = Array.from({ length: 8 }).map((_, i) => ({
  id: `23456-${i}`,
  billingDate: "23 Jan 2024",
  creator: {
    name: "Emily Tyler",
    email: "tyleremily24@gmail.com",
    gender: "Female",
    birthday: "May 16, 1996",
    age: 24,
    coins: 3000,
    avatar: "/png/avatar-3.png",
  },
  amount: "$200",
}));

export default function InvoicesPage() {
  return (
    <div className="flex w-full min-h-screen bg-[#F6FAFE] gap-6">
      {/* Left Sidebar */}
      {/* <div className="w-1/4 bg-white rounded-2xl shadow p-4 space-y-4">
        {invoices.map((invoice, idx) => (
          <div
            key={idx}
            className={`rounded-xl px-4 py-3 cursor-pointer transition ${
              idx === 0
                ? "bg-[#EAF2FF] text-[#0A1629] font-semibold"
                : "hover:bg-gray-50 text-gray-500"
            }`}
          >
            <p className="text-xs text-[#91929E] mb-1">{invoice.date}</p>
            <p className="text-base text-[#0A1629] font-bold">
              Invoice ID #{invoice.id}
            </p>
            {idx === 0 && (
              <p className="text-sm text-[#3F8CFF] font-medium underline mt-1">
                View details
              </p>
            )}
          </div>
        ))}
      </div> */}
      <div className="w-1/4 bg-white rounded-2xl shadow p-4 space-y-4">
        {invoices.map((invoice, idx) => (
          <div
            key={invoice.id}
            className={`relative px-5 py-4 cursor-pointer transition rounded-2xl ${
              idx === 0
                ? "bg-[#F6FAFE] text-[#0A1629] font-semibold"
                : "bg-white text-gray-500 hover:bg-gray-50"
            }`}
          >
            {/* Blue Border on Active */}
            {idx === 0 && (
              <div className="absolute top-0 left-0 h-full w-1 rounded-l-2xl bg-[#247EFF]" />
            )}

            <p className="text-xs text-[#91929E] mb-1">{invoice.date}</p>
            <p className="text-base font-semibold">Invoice ID #{invoice.id}</p>

            {idx === 0 && (
              <div className="mt-2 text-[#247EFF] text-sm font-medium flex items-center gap-1">
                View details{" "}
                <span className="text-[#247EFF]">
                  <RightIcon />
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Right Panel */}
      <div className="flex-1 space-y-4">
        <Button className="bg-[#247EFF] hover:bg-[#1f6fe0] text-white font-medium rounded-xl px-6 py-3">
          Send
        </Button>

        <div className="space-y-4">
          <div className="bg-[#E8EDF6] text-[#0A1629] text-sm font-semibold px-5 py-2 rounded-full text-center w-full  mx-auto">
            Invoice ID #{invoices[0]?.id}
          </div>
          {invoiceItems.map((inv) => (
            <InvoiceCard key={inv.id} invoice={inv} />
          ))}
        </div>
      </div>
    </div>
  );
}
