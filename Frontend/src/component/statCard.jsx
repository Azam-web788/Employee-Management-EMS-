import { Card, CardContent } from "../components/ui/card";

export default function StatCard({ title, value, icon: Icon, className }) {
  return (
    <Card className={className}>
      <CardContent className="p-4 flex items-center gap-6">
        <Icon />
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <h2 className="text-xl font-bold">{value}</h2>
        </div>
      </CardContent>
    </Card>
  );
}
