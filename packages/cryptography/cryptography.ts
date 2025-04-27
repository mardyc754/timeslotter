import crypto from "crypto";

export function encrypt(text: string) {
  const iv = Buffer.alloc(16, 0);
  console.log("key", process.env.ENCRYPTION_KEY);
  console.log("algorithm", process.env.ENCRYPTION_ALGORITHM);

  console.log(Buffer.from(process.env.ENCRYPTION_KEY!, "hex").length);

  const cipher = crypto.createCipheriv(
    process.env.ENCRYPTION_ALGORITHM!,
    crypto.scryptSync(process.env.ENCRYPTION_KEY!, "GfG", 32),
    iv
  );
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
}

export function decrypt(text: string): string {
  const iv = Buffer.alloc(16, 0);
  const decipher = crypto.createDecipheriv(
    process.env.ENCRYPTION_ALGORITHM!,
    crypto.scryptSync(process.env.ENCRYPTION_KEY!, "GfG", 32),
    iv
  );
  let decrypted = decipher.update(text, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}
