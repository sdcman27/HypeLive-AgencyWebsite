"use client";

import { useEffect, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import logo from "@/public/Logo.png";
import { FaUser, FaLock } from "react-icons/fa";
import { toast } from "sonner";
import { signUpAction } from "@/app/login/actions";

export default function SignUpFormWrapper() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignUpForm />
    </Suspense>
  );
}

function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const searchParams = useSearchParams();
  const errorQuery = searchParams.get("error");
  const [error, setError] = useState(errorQuery);

  const router = useRouter();

  useEffect(() => {
    if (errorQuery) setError(errorQuery);
  }, [errorQuery]);

  const onSubmit = async (data) => {
    const toastId = toast.loading("Signing up...");

    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("password", data.password);

    const result = await signUpAction(formData);

    toast.dismiss(toastId);

    if (result.success) {
      toast.success(result.message || "Sign up successful!");
      router.push("/");
    } else {
      toast.error(result.message || "Sign up failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-violet-600 p-6">
      <Card className="w-full max-w-md bg-[#0F172A]/90 backdrop-blur-sm border border-[#1E293B]/50 text-white shadow-xl">
        <CardContent className="p-10">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div className="p-1 rounded-full">
              <div className="bg-[#0F172A] p-1 rounded-full">
                <Image src={logo} alt="Hype Live Logo" width={80} height={80} />
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="text-center text-gray-400 text-sm mt-2">
            Sign up to get started with your dashboard
          </p>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/90 text-white text-sm text-center p-2 rounded mt-4 backdrop-blur-sm">
              {error}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            {/* Email */}
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="email"
                placeholder="Email"
                required
                {...register("email")}
                className="pl-10 h-11 bg-[#1E293B]/70 text-white border border-gray-700/50 placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="password"
                placeholder="Password"
                required
                {...register("password")}
                className="pl-10 h-11 bg-[#1E293B]/70 text-white border border-gray-700/50 placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white h-11 mt-2 shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              {isSubmitting ? "Signing up..." : "Sign Up"}
            </Button>

            {/* Login Link */}
            <p className="text-center text-sm mt-4 text-gray-400">
              Already have an account?{" "}
              <button
                onClick={() => router.push("/")}
                type="button"
                className="text-blue-400 hover:underline font-medium"
              >
                Sign In
              </button>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
