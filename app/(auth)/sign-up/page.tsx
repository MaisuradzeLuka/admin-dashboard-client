import AuthForm from "@/app/components/forms/AuthForm";
import SignUpForm from "@/app/components/forms/SignUpForm";

const page = () => {
  return (
    <div className="w-full flex flex-col items-center">
      <h2 className="font-bold text-xl md:text-2xl lg:text-3xl mb-6">
        Create your account
      </h2>

      <SignUpForm />
    </div>
  );
};

export default page;
