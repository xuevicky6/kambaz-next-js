import AccountNavigation from "./Navigation";

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="wd-account">
      <AccountNavigation />
      <div>{children}</div>
    </div>
  );
}
