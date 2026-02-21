import AuthForm from "@/app/components/forms/AuthForm";

const page = () => {
  const defaultValues = {
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    avatar: "",
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h2 className="font-bold text-xl md:text-2xl lg:text-3xl mb-6">
        Create your account
      </h2>

      <AuthForm variant="sign-up" defaultValues={defaultValues} />
    </div>
  );
};

export default page;
