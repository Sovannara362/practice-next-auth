import { auth } from "@/auth";
const headerToken = async () => {
  const session = await auth();
  const token = session?.user?.token;
  console.log("this is session in headear :", session?.user?.token);
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};
export default headerToken;
