import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schemas/authSchema";

import Card from "../../components/ui/Card";
import Checkbox from "../../components/ui/Checkbox";
import Typography from "../../components/ui/Typography";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import AuthLayout from "../../components/layout/AuthLayout";
import Logo from "../../components/common/Logo";


function Login() {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        } = useForm({
                resolver: zodResolver(loginSchema),  
                // Whenever this form is submitted, validate it using loginSchema.
            });

    const onSubmit = (data) => {
        console.log(data);
        };

  return (
    <AuthLayout>
      <Card className="w-full max-w-md">

        <div className="mb-8 flex flex-col items-center">

          <Logo size="text-4xl" />

          <Typography variant="h2" className="mt-6">
            Welcome Back
          </Typography>

          <Typography variant="body">
            Sign in to continue
          </Typography>

        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>

          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            {...register("email")}
            error={errors.email?.message}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            {...register("password")}
            error={errors.password?.message}
          />

          <div className="flex items-center justify-between">

            <Checkbox
                label="Remember Me"
                {...register("rememberMe")}
            />

            <Typography
              variant="small"
              className="cursor-pointer text-blue-600 hover:underline"
            >
              Forgot Password?
            </Typography>

          </div>

          <Button
                type="submit"
                loading={isSubmitting}
            >
                Login
            </Button>

        </form>

      </Card>
    </AuthLayout>
  );
}

export default Login;