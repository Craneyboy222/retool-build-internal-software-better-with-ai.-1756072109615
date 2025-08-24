import Link from 'next/link';

const AdminDashboard = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <ul className="list-disc list-inside">
        <li><Link href="/admin/users"><a>Manage Users</a></Link></li>
        <li><Link href="/admin/products"><a>Manage Products</a></Link></li>
        <li><Link href="/admin/orders"><a>Manage Orders</a></Link></li>
        <li><Link href="/admin/analytics"><a>View Analytics</a></Link></li>
      </ul>
    </div>
  );
};

export default AdminDashboard;