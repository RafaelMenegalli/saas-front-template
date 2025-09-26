import {
    BookOpen,
    NotebookPen,
    Settings2,
    SquareTerminal
} from "lucide-react"
import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarRail
} from "@/components/ui/sidebar"

const data = {
    user: {
        name: "Rafael",
        email: "exemplo@exemplo.com",
        avatar: "/avatars/avatar.jpg",
    },
    navMain: [
        {
            title: "Páginas",
            url: "#",
            icon: SquareTerminal,
            isActive: true,
            items: [
                {
                    title: "Dashboard",
                    url: "/dashboard",
                }
            ],
        },
        {
            title: "Cadastros",
            url: "#",
            icon: NotebookPen,
            items: [
                {
                    title: "Usuários",
                    url: "/users",
                },
                {
                    title: "Produtos",
                    url: "/products",
                }
            ],
        },
        {
            title: "Documentação",
            url: "#",
            icon: BookOpen,
            items: [
                {
                    title: "Introdução",
                    url: "/docs/introduction",
                }
            ],
        },
        {
            title: "Configurações",
            url: "#",
            icon: Settings2,
            items: [
                {
                    title: "Geral",
                    url: "/settings/general",
                },
            ],
        },
    ]
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <NavUser user={data.user} />
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
            </SidebarContent>
            <SidebarRail />
        </Sidebar>
    )
}
