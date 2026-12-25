import { zodResolver } from "@hookform/resolvers/zod";
import { Box, TextField } from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import SubmitButton from "@/components/common/SubmitButton";
import { type LoginFormData, loginSchema } from "@/schemas/authSchemas";

import PasswordField from "./PasswordInput";

type LoginFormProps = {
  onSubmit: (data: LoginFormData) => void;
  isPending: boolean;
};

export default function LoginForm({ onSubmit, isPending }: LoginFormProps) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box
      component="form"
      method="post"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Email"
            fullWidth
            margin="normal"
            error={!!errors.email}
            helperText={errors.email?.message ?? ""}
          />
        )}
      />

      <PasswordField
        name="password"
        control={control}
        label="Password"
        error={errors.password}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
      />

      <SubmitButton fullWidth size="large" loading={isPending} sx={{ mt: 2 }}>
        Log in
      </SubmitButton>
    </Box>
  );
}
