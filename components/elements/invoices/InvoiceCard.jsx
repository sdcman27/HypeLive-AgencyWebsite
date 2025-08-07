import Image from "next/image";

export function InvoiceCard({ invoice }) {
  return (
    <div className="bg-white rounded-2xl p-5 flex items-center justify-between shadow-sm">
      {/* Invoice ID */}
      <div className="min-w-[100px]">
        <p className="text-sm text-gray-400">Invoice ID</p>
        <p className="text-base font-semibold text-[#0A1629]">#{invoice.id}</p>
      </div>

      {/* Billing Date */}
      <div className="min-w-[130px]">
        <p className="text-sm text-gray-400">Billing Date</p>
        <p className="text-base font-semibold text-[#0A1629]">
          {invoice.billingDate}
        </p>
      </div>

      {/* Creator */}
      <div className="min-w-[100px]">
        <p className="text-sm text-gray-400">Creator</p>
        <div className="mt-1">
          <Image
            src={invoice.creator.avatar}
            alt={invoice.creator.name}
            width={32}
            height={32}
            className="rounded-full object-cover"
          />
        </div>
      </div>

      {/* Amount */}
      <div className="min-w-[100px]">
        <p className="text-sm text-gray-400">Amount</p>
        <p className="text-base font-semibold text-green-500">
          ${invoice.amount}
        </p>
      </div>

      {/* Remove Button */}
      <div>
        <button className="bg-red-100 text-red-600 font-medium text-sm px-4 py-1.5 rounded-lg hover:bg-red-200 transition">
          Remove
        </button>
      </div>
    </div>
  );
}
