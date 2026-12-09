import { Alert, Platform } from "react-native";

type ConfirmOptions = {
  title: string;
  message: string;
  /** Text of the button that goes ahead, e.g. "Yes, delete". */
  confirmText: string;
};

/**
 * Asks "are you sure?" and resolves to true when the user agrees.
 * React Native's Alert does nothing in a browser, so the web version uses window.confirm.
 */
export function confirm({ title, message, confirmText }: ConfirmOptions): Promise<boolean> {
  if (Platform.OS === "web") {
    return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  }

  return new Promise((resolve) => {
    Alert.alert(title, message, [
      { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
      { text: confirmText, style: "destructive", onPress: () => resolve(true) },
    ]);
  });
}
