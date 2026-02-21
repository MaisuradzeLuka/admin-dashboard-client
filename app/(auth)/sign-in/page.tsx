import AuthForm from "@/app/components/forms/AuthForm";

const page = () => {
  const defaultValues = {
    email: "",
    password: "",
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h2 className="font-bold text-xl md:text-2xl lg:text-3xl mb-6">
        Log into your account
      </h2>
      <AuthForm variant="sign-in" defaultValues={defaultValues} />
    </div>
  );
};

export default page;
