export default function MarketingPageWrapper({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <div className="relative flex w-full flex-1 flex-col items-center bg-background pt-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[-99] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
      />
      {children}
    </div>
  );
}
