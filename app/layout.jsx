import { Shell } from "./views";
import "./style.css";
export const metadata = {
  title: "Washing Machine Repair & Deep Cleaning in South Chennai | Sri Vishnu",
  description:
    "Same-day doorstep repairs, jet washing and descaling. ₹199 inspection waived on repair. Call 8124302848.",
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
