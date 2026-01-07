import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background px-4">
      <SignUp routing="hash" />
    </div>
  );
}
