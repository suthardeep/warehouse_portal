import { createRouter, RouterProvider } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import AppShimmer from "./components/empty-states/AppShimmer";
import GlobalNotFound from "./components/empty-states/GlobalNotFound";
import { routeTree } from "./routeTree.gen";
import { useAuthStore } from "./store/useAuthStore";
import { queryClient } from "./lib/queryClient";
import { TokenUtil } from "./utils/tokenUtil";
import { getProfile } from "./features/auth/login/api/queryFunctions";

export const router = createRouter({
  routeTree,
  context: {
    isLoggedIn: false,
    queryClient,
  },
  scrollRestoration: true,
  defaultErrorComponent: (e : any) => <GlobalNotFound error={e?.error} />,
  defaultPendingComponent: () => <AppShimmer />,
  defaultNotFoundComponent: () => <GlobalNotFound />,
});

export type AppRouter = typeof router;

const AuthInitializer = () => {
  const { isLoggedIn, setAuth, clearAuth } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = TokenUtil.getToken();
      
      if (!token) {
        console.log("🚫 [AUTH INIT] No token found, clearing auth");
        clearAuth();
        setIsChecking(false);
        return;
      }

      try {
        console.log("🔍 [AUTH INIT] Token found, validating with profile API");
        const response = await getProfile();
        if (response?.data) {
          console.log("✅ [AUTH INIT] Profile API success, setting auth", response.data);
          setAuth(response.data);
        } else {
          console.log("❌ [AUTH INIT] Profile API returned no data, clearing auth");
          TokenUtil.clearToken();
          clearAuth();
        }
      } catch (error) {
        console.error("💥 [AUTH INIT] Profile API failed:", error);
        TokenUtil.clearToken();
        clearAuth();
      } finally {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, []);

  if (isChecking) {
    console.log("⏳ [AUTH INIT] Checking authentication...");
    return <AppShimmer />;
  }

  console.log("🚀 [AUTH INIT] Auth check complete, isLoggedIn:", isLoggedIn);

  return (
    <RouterProvider
      router={router}
      context={{
        isLoggedIn,
        queryClient,
      }}
    />
  );
};

export default AuthInitializer;

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}