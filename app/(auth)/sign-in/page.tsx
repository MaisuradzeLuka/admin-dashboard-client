import SignInForm from "@/app/components/forms/SignInForm";

const page = () => {
  return (
    <div className="w-full flex flex-col items-center">
      <h2 className="font-bold text-xl md:text-2xl lg:text-3xl mb-6">
        Log into your account
      </h2>

      <SignInForm />
    </div>
  );
};

export default page;
