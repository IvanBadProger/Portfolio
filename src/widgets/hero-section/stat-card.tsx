interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}

export const StatCard = ({ icon: Icon, value, label }: StatCardProps) => (
  <div
    className="group relative p-4 rounded-2xl bg-card/50 backdrop-blur-sm border hover:border-primary/50 transition-all duration-300 hover:scale-105">
    <div
      className="absolute inset-0 bg-linear-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <Icon className="h-8 w-8 text-primary mb-2 mx-auto group-hover:animate-bounce" />
    <div className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
      {value}
    </div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);