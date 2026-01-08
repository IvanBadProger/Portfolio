import { cn } from "../lib";

interface LogoProps {
  className?: string;
}

export function Logo({ className, }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('rounded-lg bg-primary text-primary-foreground flex items-center justify-center',)}>
        <span className="font-bold text-sm">Ивантус</span>
        {/*fix: Норм название  */}
      </div>
      <span className={cn('font-semibold tracking-tight')}>
        DevPortfolio
      </span>
    </div>
  );
}