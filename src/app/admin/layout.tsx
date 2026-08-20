import AdminNav from '@/components/admin/AdminNav';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-container py-12 md:py-16">
      <AdminNav />
      {children}
    </div>
  );
}
