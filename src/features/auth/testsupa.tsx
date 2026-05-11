import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);

export default function Test() {
  const testConnection = async () => {
    const { data, error } = await supabase.from("your_table").select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);
  };

  return <button onClick={testConnection}>Test Supabase</button>;
}
