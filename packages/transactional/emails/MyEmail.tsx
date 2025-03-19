import { Button, Html } from "@react-email/components";
import * as React from "react";

export const MyEmail = () => {
  return (
    <Html>
      <Button
        href="https://example.com"
        style={{ background: "#000", color: "#fff", padding: "20px 20px" }}
      >
        Click me
      </Button>
    </Html>
  );
};

export default MyEmail;
