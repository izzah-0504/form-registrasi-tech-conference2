import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import "./App.css"; // ✅ tambahkan ini

function validatePassword(value) {
  if (!value) return "Password wajib diisi";
  const hasMinLength = value.length >= 8;
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[!@#$%^&*]/.test(value);
  if (!hasMinLength || !hasNumber || !hasSymbol) {
    return "Password harus 8+ karakter, mengandung angka & simbol";
  }
  return true;
}

export default function App() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const onSubmit = (data) => {
    console.log("Data Registrasi:", data);
    setSubmittedName(data.fullName);
    setIsSubmitted(true);
    reset();
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="form-container">
      <h2 className="form-title">Tech Conference Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Nama Lengkap */}
        <label>Nama Lengkap</label>
        <input
          type="text"
          {...register("fullName", { required: "Nama lengkap wajib diisi" })}
          placeholder="Masukkan nama lengkap"
        />
        {errors.fullName && (
          <p className="error-text">{errors.fullName.message}</p>
        )}

        {/* Username */}
        <label>Username</label>
        <input
          type="text"
          {...register("username", {
            required: "Username wajib diisi",
            minLength: { value: 6, message: "Username minimal 6 karakter" },
            maxLength: { value: 20, message: "Username maksimal 20 karakter" },
          })}
          placeholder="Masukkan username"
        />
        {errors.username && (
          <p className="error-text">{errors.username.message}</p>
        )}

        {/* Email */}
        <label>Email</label>
        <input
          type="email"
          {...register("email", {
            required: "Email wajib diisi",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Format email tidak valid",
            },
          })}
          placeholder="contoh@email.com"
        />
        {errors.email && (
          <p className="error-text">{errors.email.message}</p>
        )}

        {/* Password */}
        <label>Password</label>
        <input
          type="password"
          {...register("password", {
            required: "Password wajib diisi",
            validate: validatePassword,
          })}
          placeholder="Minimal 8 karakter, ada angka & simbol"
        />
        {errors.password && (
          <p className="error-text">{errors.password.message}</p>
        )}

        {/* Umur */}
        <label>Umur</label>
        <input
          type="number"
          {...register("age", {
            required: "Peserta harus berusia antara 18 dan 100 tahun",
            min: { value: 18, message: "Peserta harus berusia antara 18 dan 100 tahun" },
            max: { value: 100, message: "Peserta harus berusia antara 18 dan 100 tahun" },
          })}
          placeholder="Masukkan umur"
        />
        {errors.age && <p className="error-text">{errors.age.message}</p>}

        {/* Tipe Tiket */}
        <label>Tipe Tiket</label>
        <select
          {...register("ticketType", {
            required: "Anda harus memilih tipe tiket",
          })}
        >
          <option value="">-- Pilih Tipe Tiket --</option>
          <option value="General Access">General Access</option>
          <option value="VIP">VIP</option>
          <option value="Student">Student</option>
        </select>
        {errors.ticketType && (
          <p className="error-text">{errors.ticketType.message}</p>
        )}

        {/* Website */}
        <label>Situs Web Pribadi (opsional)</label>
        <input
          type="url"
          {...register("websiteUrl", {
            pattern: {
              value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
              message: "Format URL tidak valid",
            },
          })}
          placeholder="https://contoh.com"
        />
        {errors.websiteUrl && (
          <p className="error-text">{errors.websiteUrl.message}</p>
        )}

        {/* Checkbox */}
        <div className="checkbox-group">
          <input
            type="checkbox"
            {...register("agreeToTerms", {
              required: "Anda harus menyetujui syarat dan ketentuan",
            })}
          />
          <label>Saya setuju dengan syarat & ketentuan</label>
        </div>
        {errors.agreeToTerms && (
          <p className="error-text">{errors.agreeToTerms.message}</p>
        )}

        <button type="submit">Daftar Sekarang</button>

        {isSubmitted && (
          <p className="success-message">
            Registrasi Berhasil, {submittedName}!
          </p>
        )}
      </form>
    </div>
  );
}
