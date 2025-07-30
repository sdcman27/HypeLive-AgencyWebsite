// "use server";

// import { createServerClient } from "@supabase/ssr";
// import { cookies, headers } from "next/headers";

// export async function signInAction(formData) {
//   const cookieStore = cookies();
//   const headerStore = headers();

//   const supabase = createServerClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
//     {
//       cookies: {
//         get: (name) => cookieStore.get(name)?.value,
//         set: (name, value, options) =>
//           cookieStore.set({ name, value, ...options }),
//         remove: (name, options) => cookieStore.delete({ name, ...options }),
//       },
//       headers: () => headerStore,
//     }
//   );

//   const email = formData.get("email");
//   const password = formData.get("password");

//   const { error } = await supabase.auth.signInWithPassword({ email, password });

//   if (error) {
//     return { success: false, message: error.message };
//   }

//   return { success: true };
// }

// "use server";

// import { headers, cookies } from "next/headers";
// import { createServerClient } from "@supabase/ssr";
// import { createClient } from "@/lib/supabase/client";

// // --- Sign In ---
// export async function signInAction(formData) {
//   const cookieStore = cookies();
//   const headerStore = headers();

//   const supabase = createServerClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
//     {
//       cookies: {
//         get: (name) => cookieStore.get(name)?.value,
//         set: (name, value, options) =>
//           cookieStore.set({ name, value, ...options }),
//         remove: (name, options) => cookieStore.delete({ name, ...options }),
//       },
//       headers: () => headerStore,
//     }
//   );

//   const email = formData.get("email");
//   const password = formData.get("password");

//   const { error } = await supabase.auth.signInWithPassword({ email, password });

//   if (error) {
//     return { success: false, message: error.message };
//   }

//   return { success: true };
// }

// // --- Sign Up ---
// export async function signUpAction(formData) {
//   const email = formData.get("email")?.toString();
//   const password = formData.get("password")?.toString();
//   const supabase = createClient();
//   const origin = headers().get("origin");

//   if (!email || !password) {
//     return { error: "Email and password are required" };
//   }

//   const { error } = await supabase.auth.signUp({
//     email,
//     password,
//     options: {
//       emailRedirectTo: `${origin}/auth/callback`,
//     },
//   });

//   if (error) {
//     console.error(error.code + " " + error.message);
//     return {
//       success: false,
//       message: error.message,
//       redirect: "/sign-up?error=" + encodeURIComponent(error.message),
//     };
//   } else {
//     return {
//       success: true,
//       message:
//         "Thanks for signing up! Please check your email for a verification link.",
//       redirect:
//         "/sign-up?success=" +
//         encodeURIComponent(
//           "Thanks for signing up! Please check your email for a verification link."
//         ),
//     };
//   }
// }

"use server";

import { headers, cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

// --- Sign In ---
export async function signInAction(formData) {
  const cookieStore = cookies();
  const headerStore = headers();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get: (name) => cookieStore.get(name)?.value,
        set: (name, value, options) =>
          cookieStore.set({ name, value, ...options }),
        remove: (name, options) => cookieStore.delete({ name, ...options }),
      },
      headers: () => headerStore,
    }
  );

  const email = formData.get("email");
  const password = formData.get("password");

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true };
}

// --- Sign Up ---
export async function signUpAction(formData) {
  const cookieStore = cookies();
  const headerStore = headers();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get: (name) => cookieStore.get(name)?.value,
        set: (name, value, options) =>
          cookieStore.set({ name, value, ...options }),
        remove: (name, options) => cookieStore.delete({ name, ...options }),
      },
      headers: () => headerStore,
    }
  );

  const email = formData.get("email")?.toString();
  const password = formData.get("password")?.toString();
  const origin = headerStore.get("origin");

  if (!email || !password) {
    return {
      success: false,
      message: "Email and password are required",
    };
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    console.error(error.code + " " + error.message);
    return {
      success: false,
      message: error.message,
      redirect: "/sign-up?error=" + encodeURIComponent(error.message),
    };
  } else {
    return {
      success: true,
      message:
        "Thanks for signing up! Please check your email for a verification link.",
      redirect:
        "/sign-up?success=" +
        encodeURIComponent(
          "Thanks for signing up! Please check your email for a verification link."
        ),
    };
  }
}
