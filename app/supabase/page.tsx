import { createServerSupabaseClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
  const supabase = createServerSupabaseClient(cookieStore);

  const { data: todos } = await supabase.from("todos").select();

  return (
    <div className="min-h-screen bg-background px-6 py-12 text-foreground">
      <h1 className="mb-8 text-3xl font-semibold text-zinc-950">Supabase Demo</h1>
      <ul className="space-y-4">
        {todos?.map((todo: { id: number; name: string }) => (
          <li key={todo.id} className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
            {todo.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
