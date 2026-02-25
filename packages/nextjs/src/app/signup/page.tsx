import { register } from "@/actions/auth";
import { revalidatePath } from "next/cache";

const SignupPage = () => {
  return (
    <div>
      <form
        action={async (formData) => {
          "use server";

          const phone = formData.get("phone") as string;
          const password = formData.get("password") as string;
          await register(phone, password);

          revalidatePath("/");
        }}
      >
        <input type="text" name="phone" placeholder="Phone" required />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
        />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignupPage;
