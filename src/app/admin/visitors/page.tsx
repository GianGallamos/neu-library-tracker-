import { getAdminData } from "@/lib/actions";
import { VisitorsTable } from "@/components/admin/visitors-table";
import { revalidatePath } from "next/cache";

export default async function VisitorsPage() {
    const { users } = await getAdminData();

    async function handleAction() {
        'use server'
        revalidatePath('/admin/visitors');
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Visitor Management</h1>
                <p className="text-muted-foreground">View and manage all registered library visitors.</p>
            </div>
            <VisitorsTable users={users} onAction={handleAction} />
        </div>
    );
}
