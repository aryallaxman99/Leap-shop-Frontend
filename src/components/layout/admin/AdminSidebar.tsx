import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { MENU_ITEMS } from '../../../constants/menu'
import useAuthStore from '../../../store/authStore'
import { Cookies } from 'react-cookie'
import { TOKEN_NAMES } from '../../../constants/tokenName'

const cookies = new Cookies()

const AdminSidebar = () => {
  const { user, setUser } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    cookies.remove(TOKEN_NAMES.ACCESS_TOKEN)
    cookies.remove(TOKEN_NAMES.REFRESH_TOKEN)
    setUser(null)
    navigate('/login')
    // TODO logout api call 
    
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <aside className="w-64 h-full bg-white border-r border-gray-200 shrink-0 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-200 font-bold text-lg">
        Admin
      </div>

      <nav className="flex-1 p-3 flex flex-col gap-1">
        {MENU_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={isActive ? 'text-blue-600' : 'text-gray-400'}>
                  {item.icon}
                </span>
                {item.label}
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate capitalize">{user?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-400 hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default AdminSidebar