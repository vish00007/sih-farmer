import { useRef, useState } from "react";

export function Otp() {
  const inputRef = useRef([]);
  const length = 6;
  const [otp, setOtp] = useState(Array(length).fill(""));

  const handleVerify = () => {
    const otpValue = otp.join("");
    if (otpValue.length < length) {
      alert("Please enter the full 6-digit OTP.");
      return;
    }
    console.log("Entered OTP:", otpValue);
    // 👉 Call backend API to verify OTP here
    alert(`OTP Verified: ${otpValue}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-50 via-emerald-100 to-green-200 px-4">
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md text-center">
        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-green-700 mb-2">
          Verify OTP
        </h1>
        <p className="text-gray-600 mb-6">
          Enter the 6-digit code sent to your mobile number 📲
        </p>

        {/* OTP Boxes */}
        <div className="flex justify-center gap-3 mb-6">
          {Array(length)
            .fill(0)
            .map((_, index) => (
              <Subbox
                key={index}
                otpref={(el) => (inputRef.current[index] = el)}
                onDone={() => {
                  if (index + 1 < length) {
                    inputRef.current[index + 1].focus();
                  }
                }}
                goBack={() => {
                  if (index - 1 >= 0) {
                    inputRef.current[index - 1].focus();
                  }
                }}
                value={otp[index]}
                setValue={(val) => {
                  const newOtp = [...otp];
                  newOtp[index] = val;
                  setOtp(newOtp);
                }}
              />
            ))}
        </div>

        {/* Verify Button */}
        <button
          onClick={handleVerify}
          className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg shadow-md hover:from-green-700 hover:to-emerald-700 transition transform hover:scale-105"
        >
          Verify OTP
        </button>

        {/* Footer */}
        <p className="mt-6 text-sm text-gray-600">
          Didn’t receive the code?{" "}
          <button className="text-green-700 font-semibold hover:underline">
            Resend OTP
          </button>
        </p>
      </div>
    </div>
  );
}

function Subbox({ otpref, onDone, goBack, value, setValue }) {
  const handleChange = (e) => {
    const val = e.target.value;
    if (/^[0-9]$/.test(val)) {
      setValue(val);
      onDone && onDone();
    } else {
      setValue("");
    }
  };

  const handleKey = (e) => {
    if (e.key === "Backspace") {
      if (value === "") {
        goBack && goBack();
      } else {
        setValue("");
      }
    }
  };

  return (
    <input
      value={value}
      ref={otpref}
      onChange={handleChange}
      onKeyDown={handleKey}
      maxLength={1}
      type="text"
      inputMode="numeric"
      className="w-12 h-12 rounded-lg text-center border border-gray-300 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
    />
  );
}
