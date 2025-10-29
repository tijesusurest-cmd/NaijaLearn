import Logo from "@/components/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 p-4">
        <div className="absolute top-8 left-8 group">
            <Logo expandOnHover={true} />
        </div>
      {children}
    </div>
  );
}
