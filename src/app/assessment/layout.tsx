import DashboardLayout from '../dashboard/layout'

// Reuse the dashboard layout for assessment pages as well
export default function AssessmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <DashboardLayout>{children}</DashboardLayout>
}
