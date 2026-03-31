import { ReactNode } from "react";
import KambazNavigation from "./Navigation";
import ReduxProvider from "./ReduxProvider";
import Session from "./account/Session";
import "./styles.css";

export default function KambazLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <ReduxProvider>
      <Session>
        <div className="d-flex" id="wd-kambaz">
          <div>
            <KambazNavigation />
          </div>
          <div className="flex-fill ps-3 wd-main-content-offset">{children}</div>
        </div>
      </Session>
    </ReduxProvider>
  );
}
