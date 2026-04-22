import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { handelGetAboutUsSUM } from "./component/aipcalls/Submit";

export async function middleware(request: NextRequest) {
  const currentPath = request.nextUrl.pathname;
  let isMaintenanceMode = false;

  try {
    const userProfileData = await handelGetAboutUsSUM({
      geturl: "web_portal/custom_user/",
    });

    if (userProfileData?.detail?.toLowerCase().includes("maintenance")) {
      isMaintenanceMode = true;
    }
  } catch (error: any) {
    if (
      error?.response?.status === 401 &&
      error?.response?.data?.detail?.toLowerCase().includes("maintenance")
    ) {
      isMaintenanceMode = true;
    } else {
      throw error;
    }
  }

  if (isMaintenanceMode && currentPath !== "/service-under-maintenance") {
    return NextResponse.redirect(
      new URL("/service-under-maintenance", request.url),
    );
  }

  // ===== REDIRECT FROM MAINTENANCE PAGE IF SYSTEM IS WORKING =====
  if (!isMaintenanceMode && currentPath === "/service-under-maintenance") {
    // Redirect to appropriate dashboard based on role
    return NextResponse.redirect(new URL("/", request.url));
  }

  const isLogin = request.cookies.get("loginVerifed");
  const isPasswordChange = request.cookies.get("passwordChange");
  const isUserVerified = request.cookies.get("isUserVerified");
  const isforgototp = request.cookies.get("isforgototp");
  const isOtpVerified = request.cookies.get("isOtpVerified");

  if (isUserVerified?.value === "true") {
    if (
      currentPath === "/login/verifyotp" ||
      currentPath === "/login" ||
      currentPath === "/login/forgotPassword" ||
      currentPath === "/login/newpassword" ||
      currentPath === "/login/forgototp"
    ) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  } else if (isforgototp?.value === "true") {
    if (currentPath !== "/login/forgototp") {
      return NextResponse.redirect(new URL("/login/forgototp", request.url));
    }
  } else if (isOtpVerified?.value === "true") {
    if (currentPath !== "/login/newpassword") {
      return NextResponse.redirect(new URL("/login/newpassword", request.url));
    }
  } else if (isPasswordChange?.value === "true") {
    if (currentPath !== "/login/passwordChange") {
      return NextResponse.redirect(
        new URL("/login/passwordChange", request.url),
      );
    }
  } else {
    if (isLogin?.value === "true") {
      if (currentPath !== "/login/verifyotp") {
        return NextResponse.redirect(new URL("/login/verifyotp", request.url));
      }
    } else {
      if (currentPath !== "/login" && currentPath !== "/login/forgotPassword") {
        return NextResponse.redirect(new URL("/login", request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|favicon.ico).*)"],
};

// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(request: NextRequest) {
//   const isLogin = request.cookies.get("loginVerifed");
//   console.log("isLogin::: ", isLogin);
//   const isPasswordChange = request.cookies.get("passwordChange");
//   console.log("isPasswordChange::: ", isPasswordChange);
//   const isUserVerified = request.cookies.get("isUserVerified");
//   console.log("isUserVerified::: ", isUserVerified);
//   console.log("isUserVerified::: ", isUserVerified);
//   const isforgototp = request.cookies.get("isforgototp");
//   const isOtpVerified = request.cookies.get("isOtpVerified");
//   const currentPath = request.nextUrl.pathname;
//   console.log("currentPath::: ", currentPath);

//   if (isUserVerified?.value === "true") {
//     if (
//       currentPath === "/login/verifyotp" ||
//       currentPath === "/login" ||
//       currentPath === "/login/forgotPassword" ||
//       currentPath === "/login/newpassword" ||
//       currentPath === "/login/forgototp"
//     ) {
//       return NextResponse.redirect(new URL("/", request.url));
//     }
//   } else if (isforgototp?.value === "true") {
//     if (currentPath !== "/login/forgototp") {
//       return NextResponse.redirect(new URL("/login/forgototp", request.url));
//     }
//   } else if (isOtpVerified?.value === "true") {
//     if (currentPath !== "/login/newpassword") {
//       return NextResponse.redirect(new URL("/login/newpassword", request.url));
//     }
//   } else if (isPasswordChange?.value === "true") {
//     if (currentPath !== "/login/passwordChange") {
//       return NextResponse.redirect(
//         new URL("/login/passwordChange", request.url),
//       );
//     }
//   } else {
//     if (isLogin?.value === "true") {
//       if (currentPath !== "/login/verifyotp") {
//         return NextResponse.redirect(new URL("/login/verifyotp", request.url));
//       }
//     } else {
//       if (currentPath !== "/login" && currentPath !== "/login/forgotPassword") {
//         return NextResponse.redirect(new URL("/login", request.url));
//       }
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/((?!_next/static|favicon.ico).*)"],
// };
