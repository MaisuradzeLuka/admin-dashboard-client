"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { signInSchema, signUpSchema } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { FieldValues, Path, useForm, DefaultValues } from "react-hook-form";

type Props<T extends FieldValues> = {
  variant: "sign-in" | "sign-up";
  defaultValues: DefaultValues<T>;
};

const AuthForm = <T extends FieldValues>({
  variant,
  defaultValues,
}: Props<T>) => {
  const schema = variant === "sign-in" ? signInSchema : signUpSchema;
  const form = useForm({
    resolver: zodResolver(schema as any),
    defaultValues,
  });

  const handleSubmit = async (values: T) => {
    console.log(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="w-full flex flex-col items-center max-w-md bg-linear-to-b from-white/6 to-white/3 rounded-lg p-6"
      >
        {variant === "sign-up" && (
          <FormField
            control={form.control}
            name={"fullname" as Path<T>}
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="font-bold mb-2">Your name</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name={"email" as Path<T>}
          render={({ field }) => (
            <FormItem className="w-full  mt-6">
              <FormLabel className="font-bold mb-2">Your Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="example@example.com"
                  className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name={"password" as Path<T>}
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel className="font-bold mb-2 mt-6">
                Your Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="example password"
                  className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {variant === "sign-up" && (
          <FormField
            control={form.control}
            name={"confirmPassword" as Path<T>}
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="font-bold mb-2 mt-6">
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="example password"
                    className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {variant === "sign-up" && (
          <FormField
            control={form.control}
            name={"avatar" as Path<T>}
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="font-bold mb-2 mt-6">
                  Your Avatar
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="example password"
                    className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <Button className="mt-4 cursor-pointer w-full" type="submit">
          Submit
        </Button>

        <Button
          className="w-max h-max mt-4 p-0 cursor-pointer bg-transparent hover:bg-transparent"
          type="button"
        >
          Use a guest account
        </Button>

        <p className="text-sm text-center mt-4">
          {variant === "sign-in" ? (
            <>
              Don't have an account? Try{" "}
              <Link href="/sign-up" className="text-blue-500">
                Sign up
              </Link>{" "}
              instead
            </>
          ) : (
            <>
              Already have an account? Try{" "}
              <Link href="/sign-in" className="text-blue-500">
                Sign in
              </Link>{" "}
              instead
            </>
          )}
        </p>
      </form>
    </Form>
  );
};

export default AuthForm;
