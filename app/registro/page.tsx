import { redirect } from "next/navigation";

// There are no accounts in this demo. The old address still leads somewhere useful.
export default function RegistroPage() {
    redirect("/login");
}
