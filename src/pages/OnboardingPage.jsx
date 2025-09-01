import { useUser } from "@clerk/clerk-react";

function OnboardingPage() {
  const { user } = useUser();
  console.log(user);
  return <div>OnboardingPage</div>;
}

export default OnboardingPage;
