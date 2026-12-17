import { TextField } from "@mui/material";
import { type Control, Controller } from "react-hook-form";

import { POST_MAX_LENGTH, type PostFormValues } from "@/schemas/postSchemas";

export default function ContentField({
  control,
}: {
  control: Control<PostFormValues>;
}) {
  return (
    <Controller
      name="content"
      control={control}
      render={({ field, fieldState: { error } }) => {
        const length = field.value.length;
        const counter = `${length}/${POST_MAX_LENGTH}`;
        return (
          <TextField
            {...field}
            fullWidth
            multiline
            minRows={4}
            label="Content"
            placeholder="What's on your mind?"
            error={!!error}
            helperText={error ? `${error.message} · ${counter}` : counter}
            slotProps={{
              htmlInput: { maxLength: POST_MAX_LENGTH },
              formHelperText: {
                sx: {
                  textAlign: "right",
                  color:
                    length > POST_MAX_LENGTH - 50 ? "warning.main" : undefined,
                },
              },
            }}
            sx={{ mb: 2 }}
          />
        );
      }}
    />
  );
}
