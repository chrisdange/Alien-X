import { UserProfile } from "@clerk/nextjs";

export default function UserProfilePage() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <UserProfile 
          path="/user-profile"
          routing="path"
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "shadow-2xl border-0 bg-white dark:bg-neutral-900 rounded-2xl",
            }
          }}
        />
      </div>
    </div>
  );
}
