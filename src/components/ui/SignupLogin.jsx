// src/components/SignupLogin.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SignupLogin() {
  const [isSignup, setIsSignup] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50 flex justify-center items-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8"
      >
        {/* Image */}
        <motion.img
          src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Welcome"
          className="w-full h-48 object-cover rounded-lg mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        />

        {/* Toggle Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setIsSignup(true)}
            className={`px-4 py-2 rounded-lg font-semibold ${
              isSignup ? "bg-purple-500 text-white" : "bg-gray-200"
            }`}
          >
            Sign Up
          </button>
          <button
            onClick={() => setIsSignup(false)}
            className={`px-4 py-2 rounded-lg font-semibold ${
              !isSignup ? "bg-purple-500 text-white" : "bg-gray-200"
            }`}
          >
            Log In
          </button>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          {isSignup ? (
            <motion.form
              key="signup"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="space-y-4"
              autoComplete="off"
            >
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
                autoComplete="off"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
                autoComplete="off"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
                autoComplete="new-password"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-purple-500 text-white py-2 rounded-lg font-semibold shadow-md"
              >
                Sign Up
              </motion.button>
            </motion.form>
          ) : (
            <motion.form
              key="login"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="space-y-4"
              autoComplete="off"
            >
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
                autoComplete="off"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
                autoComplete="new-password"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-purple-500 text-white py-2 rounded-lg font-semibold shadow-md"
              >
                Log In
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Thank You Message */}
        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mt-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center"
            >
              🎉 Thank you for referring and visiting our academy!
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}