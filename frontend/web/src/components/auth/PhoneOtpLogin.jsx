import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Smartphone, ShieldCheck, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { verifyPhoneToken } from "../../services/authService";

export default function PhoneOtpLogin() {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const configuration = {
      widgetId: import.meta.env.VITE_MSG91_WIDGET_ID,
      tokenAuth: import.meta.env.VITE_MSG91_TOKEN_AUTH,
      exposeMethods: false,
      success: (data) => {
        handleVerificationSuccess(data);
      },
      failure: (err) => {
        console.error("OTP widget failure:", err);
        setError("Phone verification failed. Please try again.");
        setLoading(false);
      },
    };

    window.configuration = configuration;

    function loadOtpScript(urls, i = 0) {
      const s = document.createElement("script");
      s.src = urls[i];
      s.async = true;
      s.onload = () => {
        if (typeof window.initSendOTP === "function") {
          setScriptLoaded(true);
        }
      };
      s.onerror = () => {
        if (i + 1 < urls.length) loadOtpScript(urls, i + 1);
      };
      document.head.appendChild(s);
    }

    loadOtpScript([
      "https://verify.msg91.com/otp-provider.js",
      "https://verify.phone91.com/otp-provider.js",
    ]);
  }, []);

  const handleVerificationSuccess = async (data) => {
    setLoading(true);
    setError("");
    try {
      const accessToken = data.message || data.accessToken || data;
      const response = await verifyPhoneToken(accessToken);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("fullName", response.data.fullName);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data || "Could not complete phone login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const openWidget = () => {
    setError("");
    if (typeof window.initSendOTP === "function") {
      window.initSendOTP(window.configuration);
    } else {
      setError("Widget not ready yet. Please wait a moment and try again.");
    }
  };

  return (
    <div>
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
        >
          {error}
        </motion.div>
      )}

      <motion.button
        type="button"
        onClick={openWidget}
        disabled={!scriptLoaded || loading}
        whileHover={{ scale: scriptLoaded && !loading ? 1.02 : 1 }}
        whileTap={{ scale: scriptLoaded && !loading ? 0.98 : 1 }}
        className="
          group
          relative
          flex
          w-full
          items-center
          justify-center
          gap-3
          overflow-hidden
          rounded-2xl
          border
          border-purple-500/20
          bg-white/5
          py-4
          text-sm
          text-gray-300
          backdrop-blur-xl
          transition-all
          hover:border-cyan-400
          hover:text-white
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-[0_0_30px_rgba(0,229,255,.35)] transition group-hover:opacity-100" />

        <span className="relative z-10 flex items-center gap-3">
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin text-cyan-400" />
              Verifying Hunter ID...
            </>
          ) : (
            <>
              <Smartphone size={18} className="text-cyan-400" />
              Continue with Phone OTP
            </>
          )}
        </span>
      </motion.button>

      <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={13} className="text-cyan-500" />
        <span>Secured via encrypted OTP verification</span>
      </div>
    </div>
  );
}