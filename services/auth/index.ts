import { authClient } from "@/providers/auth.provider";
import { SignInData, SignUpData } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function signUpAction() {
  const mutation = useMutation({
    mutationFn: async (values: SignUpData) => {
      const { data, error } = await authClient.signUp.email(values);
      // const res = await fetch("http://localhost:8000/api/auth/sign-up", {
      //   method: "POST",
      //   body: JSON.stringify(values),
      // });

      console.log(data);

      
    },
  });

  return mutation;
}

export function signInAction() {
  const mutation = useMutation({
    mutationFn: async (values: SignInData) => {
      const { data, error } = await authClient.signIn.email(values);
      // const res = await fetch("http://localhost:8000/api/auth/sign-up", {
      //   method: "POST",
      //   body: JSON.stringify(values),
      // });

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
  });

  return mutation;
}
