import { arabicInputOTPMessages, InputOTP } from "@/components/ui/input-otp"

export function InputOTPDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <InputOTP
          label="Verification code"
          message="Enter the code we texted to your phone."
          name="verification-code"
        />
        <InputOTP
          defaultValue="482159"
          label="Filled code"
          state="filled"
        />
        <InputOTP
          defaultValue="482"
          errorMessage="The code is incomplete."
          label="Recovery code"
          state="error"
        />
        <InputOTP
          defaultValue="482159"
          label="Disabled code"
          state="disabled"
        />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <InputOTP
          defaultValue="482159"
          label="Masked code"
          mask
          state="filled"
        />
        <InputOTP
          defaultValue="4821"
          groupSize={2}
          label="Four digit code"
          length={4}
          size="sm"
          state="filled"
          variant="soft"
        />
        <InputOTP
          defaultValue="48215983"
          groupSize={4}
          label="Backup code"
          length={8}
          state="filled"
        />
      </div>

      <div dir="rtl" lang="ar" className="flex flex-wrap items-start gap-[var(--bh-space-5xl-24)]">
        <InputOTP
          defaultValue="٤٨٢١٥٩"
          dir="rtl"
          messages={arabicInputOTPMessages}
          label="رمز التحقق"
          message="أدخل الرمز المرسل إلى هاتفك."
          state="filled"
        />
        <InputOTP
          dir="rtl"
          messages={arabicInputOTPMessages}
          errorMessage="الرمز غير مكتمل."
          label="رمز الأمان"
          state="error"
        />
      </div>
    </div>
  )
}
