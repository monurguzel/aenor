import { AuthLegalLinks } from "@/components/site-footer";
import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-5 overflow-y-auto py-8">
      <Suspense>
        <SignUp />
      </Suspense>
      <AuthLegalLinks />
    </div>
  );
}
