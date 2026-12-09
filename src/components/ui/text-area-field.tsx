import { StyleSheet, type TextInputProps } from "react-native";

import { TextField } from "./text-field";

type TextAreaFieldProps = TextInputProps & {
  label: string;
  /** Height before the text grows it. */
  minHeight?: number;
};

/** A TextField for several lines: notes, outlines, context. */
export function TextAreaField({ minHeight = 120, style, ...props }: TextAreaFieldProps) {
  return (
    <TextField multiline textAlignVertical="top" style={[styles.input, { minHeight }, style]} {...props} />
  );
}

const styles = StyleSheet.create({
  input: {
    paddingTop: 12,
    paddingBottom: 12,
  },
});
