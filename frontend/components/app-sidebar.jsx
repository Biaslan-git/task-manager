import { Calendar, Home, Inbox, Search, Settings, ChevronDown, ChevronUp, User2, Plus, MoreHorizontal, SquarePen, Trash2, LogOut, Grid2x2, Layers, PlusCircleIcon } from "lucide-react"

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroupAction,
  SidebarMenuAction,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

// Menu items.
const items = [
  {
    title: "Поиск",
    url: "#",
    icon: Search,
  },
  {
    title: "Входящие",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Сегодня",
    url: "#",
    icon: Calendar,
  },
  {
    title: "История",
    url: "#",
    icon: Layers,
  },
]


const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <div className="flex flex-col justify-between h-full gap-5">
        <AppSidebarHeader />
        <AppSidebarContent />
        <AppSidebarFooter />
      </div>
    </Sidebar>
  )
}


export function AppSidebarHeader() {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton>
                <Grid2x2 className="mr-auto" /> Select Workspace
                <ChevronDown className="ml-auto" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[16rem] sm:w-[14rem]">
              <DropdownMenuItem>
                <span>Acme Inc</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Acme Corp.</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  )
}

export function AppSidebarContent() {
  return (
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <Dialog>
            <DialogTrigger>
              <SidebarMenuButton asChild className="font-semibold text-foreground my-3 cursor-pointer">
                <span className="flex">
                  <PlusCircleIcon />
                  <span>Добавить задачу</span>
                </span>
              </SidebarMenuButton>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Добавление задачи</DialogTitle>
                {/* <DialogDescription> */}
                {/*   This action cannot be undone. This will permanently delete your account */}
                {/*   and remove your data from our servers. */}
                {/* </DialogDescription> */}
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-3">
                  <Label htmlFor="task-name">Название задачи</Label>
                  <Input id="task-name" name="task-name" defaultValue="Купить хлеб" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="deadline">Срок</Label>
                  <Input id="deadline" name="deadline" defaultValue="@peduarte" />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Save changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </SidebarMenuItem>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton asChild>
              <a href={item.url}>
                <item.icon />
                <span>{item.title}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))
        }
      </SidebarMenu >
    </SidebarContent >
  )
}

export function AppSidebarFooter() {
  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton>
                <User2 /> Username
                <ChevronUp className="ml-auto" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="top"
              className='w-[16rem] sm:w-[14rem]'
            >
              <DropdownMenuItem variant='destructive'>
                <LogOut />
                <span>Sign out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  )
}

