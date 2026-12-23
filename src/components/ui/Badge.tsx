type BadgeVariant = 'default' | 'success' | 'danger' | 'warning' | 'info'

interface IProps {
  name: string
  variant?: BadgeVariant
  age?: number
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-purple-100 text-purple-700',
  success: 'bg-green-100 text-green-700',
  danger:  'bg-red-100 text-red-700',
  warning: 'bg-yellow-100 text-yellow-700',
  info:    'bg-blue-100 text-blue-700',
}

const Badge = ({ name, variant = 'default' }: IProps) => {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${variantClasses[variant]}`}>
      {name}
    </span>
  )
}

export default Badge
