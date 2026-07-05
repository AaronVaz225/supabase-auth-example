import { Suspense } from "react";
import GoogleLoginDemo from "./GoogleLoginDemo";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

async function GoogleWrapper() {

  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log( { user });

  return <GoogleLoginDemo user={user} />;


}

export default function GoogleLoginPage() {

 return (
 <div>
  <Suspense fallback={<div>Loading...</div>}>
    <GoogleWrapper />
  </Suspense>
  </div>
 )
 
}