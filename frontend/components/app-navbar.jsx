import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/ui/mode-toggle";


export default function AppNavbar() {
  return (
    <div className="w-full flex justify-between items-center py-2">
      <SidebarTrigger />
      <h1 className="text-foreground">My Tasks</h1>
      <ModeToggle />
    </div >
  )
}
