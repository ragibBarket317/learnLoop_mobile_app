export type NotificationType = "reminder" | "deadline" | "award" | "report";

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  /** A web app path such as "/awards" or "/courses/abc". */
  href?: string;
  createdAt: string;
  read: boolean;
};
