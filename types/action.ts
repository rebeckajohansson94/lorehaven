// what every server action sends back. error is only there when something expected went wrong, for example when the user is not signed in.
export type ActionResult = {
  error?: string;
};
