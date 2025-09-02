"use client";

import { Mail, Linkedin, Github, Send } from "lucide-react";
import * as Yup from "yup";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function SendMessageForm() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      message: Yup.string().required("Message is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await fetch("/api/send-message", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Something went wrong");
        }

        toast.success("Message sent successfully!");
        resetForm();
      } catch (error) {
        toast.error(error.message || "Failed to send message.");
      }
    },
  });

  return (
    <section className="w-full px-4 py-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
          <form
            onSubmit={formik.handleSubmit}
            className="space-y-5"
            noValidate
          >
            <div>
              <label
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                htmlFor="name"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 backdrop-blur"
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-sm text-red-500 mt-2">{formik.errors.name}</p>
              )}
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                htmlFor="email"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 backdrop-blur"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-sm text-red-500 mt-2">
                  {formik.errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="How can I help?"
                value={formik.values.message}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 backdrop-blur"
              />
              {formik.touched.message && formik.errors.message && (
                <p className="text-sm text-red-500 mt-2">
                  {formik.errors.message}
                </p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={formik.isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white shadow hover:shadow-md disabled:opacity-50 transition-all"
            >
              <Send className="h-4 w-4" />
              {formik.isSubmitting ? "Sending..." : "Send Message"}
            </motion.button>
          </form>
      </motion.div>
    </section>
  );
}