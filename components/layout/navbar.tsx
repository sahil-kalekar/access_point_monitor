import { Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  return (
    <header className={`flex h-16 items-center justify-between border-b border-slate-700 bg-slate-800 px-6 ${className}`}>
      <div className="flex items-center">
        <h1 className="text-xl font-semibold text-white">Security Operations Center</h1>
      </div>
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-slate-700">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-slate-700">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}