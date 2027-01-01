type HeaderProps = {
  children: React.ReactNode;
  pageTitle: string;
}

export default function Header({ children, pageTitle }: HeaderProps) {
  const date = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric"
  }).format(new Date())

  return (
    <div className="[--color:var(--color-text-secondary)] [--size:var(--text-sm)]
                    bg-transparent border-b border-border h-header-h pl-header-pl pr-header-pr
                    grid grid-cols-3 items-center">
      <p className="text-(--color) text-(length:--size) ">{pageTitle}</p>

      <p className="text-(--color) text-(length:--size) justify-self-center">{date}</p>
      
      <div className="flex justify-self-end">
        {children}
      </div>
    </div>
  );
}