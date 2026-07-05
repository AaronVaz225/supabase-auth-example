import { Suspense } from "react";
import EmailPasswordDemo from "./EmailPasswordDemo";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

async function SignInWrapper() {

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();



  console.log( { user } )

  return <EmailPasswordDemo user={user} />
}


export default async function EmailPasswordPage() {

 
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <SignInWrapper />
      </Suspense>
    </div>
  )
}