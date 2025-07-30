"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { createClient } from "@/lib/supabase/client";
import { menu } from "../ui_data/dashboardData";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <aside className="w-[240px] h-screen bg-white shadow-sm flex flex-col px-4 py-6">
      {/* Logo */}
      <div className="flex justify-center mb-6 shrink-0">
        <Image src="/png/hype-logo.png" alt="Logo" width={87} height={74} />
      </div>

      {/* Scrollable Menu Section */}
      <div className="flex-1 overflow-y-auto pr-1">
        <nav className="flex flex-col gap-1">
          {menu.map(({ label, icon: Icon, href }) => {
            const active = pathname.startsWith(href); // ✅ Fix for dynamic routes
            return (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "group relative flex items-center gap-3 rounded-md px-4 py-2 text-base transition-colors",
                  active
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-muted-foreground hover:text-blue-600"
                )}
              >
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 bg-blue-600 rounded-r" />
                )}
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout Section (Sticky Bottom) */}
      <div className="mt-6 shrink-0">
        <Separator className="mb-4" />
        <Button
          variant="ghost"
          className="w-full justify-start text-base text-gray-500 font-bold hover:text-red-500 px-4"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
