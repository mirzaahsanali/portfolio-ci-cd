const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-foreground text-2xl font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[4px] after:bg-vcard-gold ">
    {children}
  </h2>
);

export default SectionTitle;
