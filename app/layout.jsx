import { Shell } from "./views";
import "./style.css";
export const metadata = {
  title: "Washing Machine Repair & Deep Cleaning in South Chennai | Sri Vishnu",
  description:
    "Doorstep repairs, jet washing and descaling in South Chennai. ₹199 inspection waived on repair. Visits require confirmation.",
  icons: { icon: "/logo.png" },
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
