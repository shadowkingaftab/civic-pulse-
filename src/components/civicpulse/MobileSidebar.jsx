import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";

export default function MobileSidebar({ selectedCrisis, onCrisisChange, onDeploy, onExport, deployedCount }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="lg:hidden fixed top-4 left-4 z-50 rounded-xl shadow-lg bg-card">
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-72 border-none">
        <Sidebar
          selectedCrisis={selectedCrisis}
          onCrisisChange={(v) => { onCrisisChange(v); setOpen(false); }}
          onDeploy={() => { onDeploy(); setOpen(false); }}
          onExport={onExport}
          deployedCount={deployedCount}
        />
      </SheetContent>
    </Sheet>
  );
}