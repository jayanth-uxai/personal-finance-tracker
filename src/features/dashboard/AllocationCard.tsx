import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'

type AllocationCardProps = {
  title: string
  amount: number
  percentage: number
  colorClass: string
}

export const AllocationCard = ({ title, amount, percentage, colorClass }: AllocationCardProps) => (
  <Card>
    <CardHeader className="pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{formatCurrency(amount)}</div>
      <div className={`mt-2 text-xs font-medium ${colorClass}`}>{percentage}% of salary</div>
    </CardContent>
  </Card>
)
