import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function CertificateNotFound() {
  return (
    <div
      dir="rtl"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f1f5f9",
        fontFamily: "Cairo, Tajawal, Arial, sans-serif",
        padding: "24px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          padding: "48px 40px",
          maxWidth: "480px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
          <AlertCircle size={56} color="#dc2626" />
        </div>

        <h1
          style={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#dc2626",
            margin: "0 0 12px",
          }}
        >
          الشهادة غير موجودة
        </h1>

        <p
          style={{
            fontSize: "15px",
            color: "#475569",
            margin: "0 0 8px",
            lineHeight: "1.7",
          }}
        >
          لم يتم العثور على هذه الشهادة في قاعدة البيانات.
        </p>

        <p
          style={{
            fontSize: "14px",
            color: "#94a3b8",
            margin: "0 0 32px",
            lineHeight: "1.7",
          }}
        >
          قد تكون الشهادة محذوفة أو أن رقم التعريف غير صحيح.
          <br />
          يُرجى التحقق من الرقم والمحاولة مرة أخرى.
        </p>

        <Link
          href="/"
          style={{
            display: "inline-block",
            background: "#0f766e",
            color: "#fff",
            borderRadius: "8px",
            padding: "12px 28px",
            fontSize: "15px",
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          العودة للصفحة الرئيسية
        </Link>
      </div>
    </div>
  );
}
