type Props = {
    children: React.ReactNode;
  };
  
  export default function Tag({ children }: Props) {
    return (
      <span
        className="font-body text-[11px] font-medium uppercase tracking-[0.10em]
                   border border-[var(--border)] text-muted
                   px-3 py-1.5 transition-colors duration-200
                   group-hover:border-navy/20 whitespace-nowrap"
      >
        {children}
      </span>
    );
  }