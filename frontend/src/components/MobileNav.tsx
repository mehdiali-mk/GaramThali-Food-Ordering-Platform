import { CircleUserRound, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet.tsx";
import { Separator } from "./ui/separator.tsx";
import { Button } from "./ui/button.tsx";
import { useAuth0 } from "@auth0/auth0-react";
import MobileNavLinks from "./MobileNavLinks.tsx";

export default function MobileNav() {
  const { isAuthenticated, loginWithRedirect, user } = useAuth0();

  return (
    <Sheet>
      <SheetTrigger>
        <Menu className="text-orange-500" />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="mt-10 mx-3 mb-2">
          {isAuthenticated ? (
            <span className="flex items-center font-bold gap-2">
              {user?.picture ? (
                <img
                  src={user?.picture}
                  alt="Profile Picture"
                  className="w-8 h-8 rounded-full border-2 border-black"
                />
              ) : (
                <CircleUserRound className="text-orange-500" />
              )}
              {user?.given_name}
            </span>
          ) : (
            <span className="flex items-center justify-center text-lg">
              Welcome to Garam Thali!
            </span>
          )}
        </SheetTitle>
        <Separator className="mx-3 h-px w-auto bg-border" />
        <SheetDescription className="flex flex-col gap-4 mx-3 mt-3">
          {isAuthenticated ? (
            <MobileNavLinks />
          ) : (
            <Button
              className="flex-1 mx-3 font-bold bg-orange-500 py-2"
              onClick={async () => await loginWithRedirect()}
            >
              {" "}
              Login In{" "}
            </Button>
          )}
        </SheetDescription>
      </SheetContent>
    </Sheet>
  );
}
