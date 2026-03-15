import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar'
import { LayoutDashboard, Calendar, Users, Briefcase, FileText, Shield } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export function AppSidebar() {
  const { pathname } = useLocation()
  const nav = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Edições', path: '/edicoes', icon: Calendar },
    { name: 'Contatos', path: '/contatos', icon: Users },
    { name: 'Marcas', path: '/marcas', icon: Briefcase },
    { name: 'Inscrições', path: '/inscricoes', icon: FileText },
    { name: 'Usuários', path: '/usuarios', icon: Shield },
  ]
  return (
    <Sidebar>
      <SidebarContent className="p-4 gap-2 border-r bg-white">
        <div className="font-bold text-2xl px-4 py-4 text-primary flex items-center gap-2">
          <Briefcase className="h-6 w-6" /> Toblu
        </div>
        <SidebarMenu>
          {nav.map((item) => (
            <SidebarMenuItem key={item.path}>
              <SidebarMenuButton
                asChild
                isActive={
                  pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path))
                }
              >
                <Link to={item.path} className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  )
}
